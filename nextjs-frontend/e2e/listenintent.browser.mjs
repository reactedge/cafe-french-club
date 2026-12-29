// Run against a local production build with LISTENINTENT_API_PORT=18035.
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

test("reveal, abandon, retry, succeed and continue practising through the site proxy", async (t) => {
  const manifest = new URL("../.next/routes-manifest.json", import.meta.url);
  const { rewrites } = JSON.parse(readFileSync(manifest, "utf8"));
  for (const rule of rewrites.afterFiles.filter(item => item.source.includes("/listenintent/"))) {
    assert.equal(new URL(rule.destination).origin, "http://127.0.0.1:18035", "Build with LISTENINTENT_API_PORT=18035");
  }
  const events = [];
  const evaluations = [];
  const api = createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    let body = "";
    for await (const chunk of req) body += chunk;
    if (url.pathname === "/v1/listenintent/journey") {
      events.push(JSON.parse(body));
      res.writeHead(204).end();
    } else if (url.pathname === "/v1/listenintent/evaluate") {
      evaluations.push(url.searchParams.get("correlationId"));
      if (evaluations.length === 2) {
        res.writeHead(502).end();
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({
        accepted: evaluations.length > 1, feedback: "Private feedback", painPoints: ["Private difficulty"],
      }));
    } else res.writeHead(404).end();
  });
  api.listen(18035, "127.0.0.1");
  await once(api, "listening");
  t.after(() => api.close());
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(5000);
  const site = "http://127.0.0.1:13035";
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.origin === site && (!url.pathname.startsWith("/api/") || url.pathname.includes("/listenintent/"))
      ? route.continue() : route.abort();
  });
  await page.goto(site);
  const click = name => page.getByRole("button", { name, exact: true }).click();
  const game = page.locator("#intent-game");
  const submit = () => game.locator("button[type=submit]").click();
  const play = async () => {
    await click("Play Intent Listener");
    await game.locator(".exercise").waitFor();
  };
  assert.equal(events.length, 0);
  await click("Reject analytics");
  await play();
  await game.locator(".answer label").first().click();
  await submit();
  await game.locator(".feedback").waitFor();
  await click("Exit game");
  assert.deepEqual(evaluations.splice(0), [null]);
  assert.deepEqual(events, []);
  await page.locator(".cookie-consent-settings").click();
  await click("Accept analytics");
  await page.reload();
  await page.locator(".cookie-consent-settings").waitFor();
  await play();
  await click("Back to introduction");
  await play();
  await game.locator(".story button").click();
  await game.locator('input[value="advanced"]').check();
  await game.locator("textarea").fill("Private learner response");
  await click("Back to introduction");
  await click("Resume game");
  await submit();
  await game.locator(".feedback").waitFor();
  await submit();
  await game.locator('[role="alert"]').waitFor();
  await submit();
  await game.locator(".feedback").waitFor();
  await page.setViewportSize({ width: 1280, height: 900 });
  // An accepted answer must leave the same widget and level usable.
  await game.locator(".story button").click();
  await game.locator("textarea").fill("Another private response");
  await submit();
  await game.locator(".feedback").waitFor();
  await click("Exit game");
  await play();
  await game.locator(".answer label").first().click();
  await click("Exit game");

  await page.locator(".cookie-consent-settings").click();
  await Promise.all([page.waitForEvent("load"), click("Reject analytics")]);
  await page.locator(".cookie-consent-settings").waitFor();
  await play();
  await click("Exit game");

  const expected = [
    ["revealed", "exited_unplayed"],
    ["revealed", "started", "story_changed", "level_changed", "paused", "resumed",
      "submitted", "submitted", "submitted", "story_changed", "submitted", "exited_after_submission"],
    ["revealed", "started", "exited_before_submission"],
  ];
  for (let i = 0; i < 100 && events.length < expected.flat().length; i++) await delay(20);
  const ids = [...new Set(events.map(item => item.correlationId))];
  assert.equal(ids.length, 3);
  assert.deepEqual(evaluations, Array(4).fill(ids[1]));
  for (const [index, correlationId] of ids.entries()) {
    assert.match(correlationId, /^[0-9a-f-]{36}$/);
    const actual = events.filter(item => item.correlationId === correlationId).sort((a, b) => a.sequence - b.sequence);
    assert.deepEqual(actual, expected[index].map((event, i) => ({ correlationId, event, sequence: i + 1 })));
  }
});
