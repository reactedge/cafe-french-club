import assert from 'node:assert/strict';
import {once} from 'node:events';
import {copyFile, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import type {AddressInfo} from 'node:net';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import express from 'express';
import {config} from '../src/config';
import {initialiseApp} from '../src/lib/initilisers';
import type {VocabularyWord} from '../src/model/words/types';

test('serves each game mode from its own vocabulary dataset', async t => {
    const bundledDirectory = config.vocabularyDirectory;
    const vocabularyDirectory = await mkdtemp(path.join(os.tmpdir(), 'vocabularytrainer-routes-'));
    t.after(async () => {
        config.vocabularyDirectory = bundledDirectory;
        await rm(vocabularyDirectory, {recursive: true, force: true});
    });
    config.vocabularyDirectory = vocabularyDirectory;
    const bundledVersions = ['v1', 'v3', 'v4'];
    for (const version of bundledVersions) {
        const file = `word.${version}.json`;
        await copyFile(path.join(bundledDirectory, file), path.join(vocabularyDirectory, file));
    }

    const app = express();
    await initialiseApp(app);
    const server = app.listen(0, '127.0.0.1');
    t.after(() => new Promise<void>((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
    }));
    await once(server, 'listening');
    const {port} = server.address() as AddressInfo;
    const baseUrl = `http://127.0.0.1:${port}`;

    async function checkWord(endpoint: string, records: VocabularyWord[]): Promise<void> {
        const response = await fetch(baseUrl + endpoint);
        assert.equal(response.status, 200, response.ok ? endpoint : `${endpoint}: ${await response.text()}`);
        assert.equal(response.headers.get('cache-control'), 'no-store');
        const word = await response.json() as VocabularyWord;
        assert.ok(records.some(({english, french}) => word.english === english.trim() && word.french === french.trim()));
    }

    for (const version of bundledVersions) {
        const file = path.join(vocabularyDirectory, `word.${version}.json`);
        const records = JSON.parse(await readFile(file, 'utf8')) as VocabularyWord[];
        await checkWord(`/word-route-per-level?version=${version}`, records);
    }

    const missingVersion = await fetch(baseUrl + '/word-route-per-level?version=v2');
    assert.equal(missingVersion.status, 503);
    const {error: dataError} = await missingVersion.json() as {error: {code: string}};
    assert.equal(dataError.code, 'unreadable');

    const newWords = [{english: 'cat', french: 'chat'}];
    for (const version of ['v2', 'v101', 'v9007199254740993']) {
        await writeFile(path.join(vocabularyDirectory, `word.${version}.json`), JSON.stringify(newWords));
        await checkWord(`/word-route-per-level?version=${version}`, newWords);
    }

    const rankedWords = JSON.parse(await readFile(config.multiLevelWordsFile, 'utf8')) as
        (VocabularyWord & {rank: number})[];
    const beginnerWords = rankedWords.filter(({rank}) => rank <= 250);
    await checkWord('/word-route-multi-levels?level=beginner', beginnerWords);

    for (const endpoint of [
        '/word-route-per-level',
        '/word-route-per-level?version=v0',
        '/word-route-per-level?version=v01',
        '/word-route-per-level?version=v1.5',
        '/word-route-per-level?version=..%2Fword.multi.json',
        '/word-route-per-level?version=v1&version=v4',
        '/word-route-per-level?level=beginner',
        '/word-route-multi-levels',
        '/word-route-multi-levels?level=v1',
        '/word-route-multi-levels?version=v1',
    ]) {
        const response = await fetch(baseUrl + endpoint);
        assert.equal(response.status, 400, endpoint);
        assert.equal(response.headers.get('cache-control'), 'no-store');
        const {error} = await response.json() as {error: {code: string}};
        assert.equal(error.code, 'invalid_level', endpoint);
    }

    for (const endpoint of ['/words/random?version=v1', '/v2/words/random?level=beginner']) {
        const response = await fetch(baseUrl + endpoint);
        assert.equal(response.status, 404, endpoint);
    }

    const origin = config.frontendUrl.split(',').map(value => value.trim()).find(Boolean);
    if (origin) {
        for (const endpoint of ['/word-route-per-level', '/word-route-multi-levels']) {
            const response: Response = await fetch(baseUrl + endpoint, {
                method: 'OPTIONS',
                headers: {Origin: origin, 'Access-Control-Request-Method': 'GET'},
            });
            assert.equal(response.status, 204, endpoint);
            assert.equal(response.headers.get('access-control-allow-origin'), origin);
        }
    }
});
