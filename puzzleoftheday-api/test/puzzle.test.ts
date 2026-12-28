import assert from 'node:assert/strict';
import {once} from 'node:events';
import test from 'node:test';
import express from 'express';
import {initialiseApp} from '../src/lib/initilisers';
import {config} from '../src/config';
import {puzzleForDate} from '../src/model/puzzle';

test('The daily puzzle rotates through twenty idioms across the year boundary', () => {
    const seen = new Set<string>();
    for (let day = 0; day < 20; day++) {
        const date = new Date(Date.UTC(2026, 11, 23 + day)).toISOString().slice(0, 10);
        const puzzle = puzzleForDate(date);
        assert.ok(puzzle);
        seen.add(puzzle.lines.join(' '));
        assert.equal(new Set(Object.values(puzzle.choices)).size, 3);
        assert.ok(puzzle.feedback.includes(puzzle.choices[puzzle.correct].toLowerCase()));
    }
    assert.equal(seen.size, 20);
    assert.deepEqual(puzzleForDate('2026-12-23')?.lines, puzzleForDate('2027-01-12')?.lines);
    assert.equal(puzzleForDate('2026-12-23')?.choices.C, 'To tackle a problem head-on');
});

test('HTTP service serves the same puzzle all day and rejects invalid dates', async context => {
    const app = express();
    await initialiseApp(app);
    const server = app.listen(0, '127.0.0.1');
    context.after(() => { server.close(); });
    await once(server, 'listening');
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const base = `http://127.0.0.1:${address.port}`;
    const status = await fetch(base + '/status');
    assert.deepEqual(await status.json(), {status: 'ok'});
    assert.ok(status.headers.has('x-ratelimit-limit'));

    const origin = config.frontendUrl.split(',')[0].trim();
    const url = base + '/puzzle?date=2024-02-29';
    const first = await fetch(url, {headers: {origin}});
    assert.equal(first.status, 200);
    assert.equal(first.headers.get('access-control-allow-origin'), origin);
    assert.ok(first.headers.has('x-ratelimit-limit'));
    const repeat = await fetch(url, {headers: {origin: 'https://other.example'}});
    assert.equal(repeat.headers.get('access-control-allow-origin'), null);
    const result = await first.json();
    assert.deepEqual(result, puzzleForDate('2024-02-29'));
    assert.deepEqual(await repeat.json(), result);

    for (const query of ['', 'date=tomorrow', 'date=2025-02-29', 'date=2024-02-01&date=2024-02-02']) {
        const response = await fetch(base + '/puzzle?' + query);
        assert.equal(response.status, 400);
        assert.deepEqual(await response.json(), {error: {code: 'invalid_date'}});
    }
});
