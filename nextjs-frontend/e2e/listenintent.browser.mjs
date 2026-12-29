// Run against a local production build with LISTENINTENT_API_PORT=18035.
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import test from "node:test";
import { chromium } from "playwright";

test("the card signals visibility to the mounted widget only with analytics consent", async (t) => {
  const manifest = new URL("../.next/routes-manifest.json", import.meta.url);
  const { rewrites } = JSON.parse(readFileSync(manifest, "utf8"));
  const path = "/v1/listenintent/evaluate";
  const journey = "/v1/listenintent/journey";
  const milestones = [];
  const rule = rewrites.afterFiles.find(item => item.source === "/api" + path);
  assert.equal(rule?.destination, "http://127.0.0.1:18035" + path, "Build with LISTENINTENT_API_PORT=18035");
  const evaluations = [];
  const api = createServer((req, res) => {
    if (req.url === journey) {
      let body = "";
      req.on("data", chunk => { body += chunk; });
      req.on("end", () => {
        milestones.push(JSON.parse(body));
        res.writeHead(204).end();
      });
      return;
    }
    evaluations.push(new URL(req.url, "http://localhost").searchParams);
    req.resume();
    res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({
      accepted: true, feedback: "Private feedback", painPoints: ["Private difficulty"],
    }));
  });
  api.listen(18035, "127.0.0.1");
  await once(api, "listening");
  t.after(() => api.close());
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(5000);
  const site = "http://127.0.0.1:13035";
  const requests = [];
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.pathname.includes("/listenintent/")) requests.push(url.pathname);
    return url.origin === site && (!url.pathname.startsWith("/api/") || [path, journey].includes(url.pathname.slice(4)))
      ? route.continue() : route.abort();
  });
  await page.addInitScript(() => {
    window.visibilityEvents = [];
    window.addEventListener("reactedge:activity", ({ detail }) => {
      if (detail.widget === "listenintent" && detail.phase === "visibility") {
        window.visibilityEvents.push(detail);
      }
    });
  });
  await page.goto(site);
  const click = name => page.getByRole("button", { name, exact: true }).click();
  const game = page.locator("#intent-game");
  const play = async () => {
    await click("Play Intent Listener");
    await game.locator(".exercise").waitFor();
  };
  const submit = async () => {
    await game.locator("button[type=submit]").click();
    await game.locator(".feedback").waitFor();
  };
  const events = () => page.evaluate(() => window.visibilityEvents);

  await click("Reject analytics");
  await play();
  await game.locator(".answer label").first().click();
  await submit();
  await click("Exit game");
  assert.deepEqual(await events(), []);

  await page.locator(".cookie-consent-settings").click();
  await click("Accept analytics");
  await page.reload();
  await page.locator(".cookie-consent-settings").waitFor();
  assert.deepEqual(await events(), []);
  await play();
  await page.waitForFunction(() => window.visibilityEvents.length > 0);
  await game.locator(".story button").click();
  await game.locator('input[value="advanced"]').check();
  await game.locator("textarea").fill("Private learner response");
  await click("Back to introduction");
  await click("Resume game");
  assert.equal(await game.locator("textarea").inputValue(), "Private learner response");
  await submit();
  await page.setViewportSize({ width: 1280, height: 900 });
  await click("Exit game");
  await play();
  await click("Back to introduction");
  await click("Exit game");
  const activity = await events();
  assert.deepEqual(activity.map(item => item.message), [
    "game-seen", "game-hidden", "game-seen", "game-hidden", "game-seen", "game-hidden",
  ]);
  assert.doesNotMatch(JSON.stringify(activity), /Private|story|answer|feedback/);
  await page.waitForLoadState("networkidle");
  assert.equal(evaluations.length, 2);
  assert.equal(evaluations[0].has("correlationId"), false);
  assert.ok(evaluations[1].get("evaluationId"));
  const id = evaluations[1].get("correlationId");
  assert.ok(id);
  const reveals = milestones.filter(item => item.event === "revealed");
  assert.equal(reveals.length, 2);
  const nextId = reveals.find(item => item.correlationId !== id).correlationId;
  assertJourney(milestones, id, [
    "revealed", "started", "story_changed", "level_changed", "paused", "resumed", "submitted", "exited_after_submission",
  ]);
  assertJourney(milestones, nextId, ["revealed", "paused", "exited_unplayed"]);
  assert.doesNotMatch(JSON.stringify(milestones), /Private/);
  const count = requests.length;

  await page.locator(".cookie-consent-settings").click();
  await Promise.all([page.waitForEvent("load"), click("Reject analytics")]);
  await page.locator(".cookie-consent-settings").waitFor();
  await play();
  await game.locator(".answer label").first().click();
  await submit();
  await click("Exit game");
  assert.deepEqual(await events(), []);
  assert.equal(evaluations[2].has("correlationId"), false);
  assert.deepEqual(requests.slice(count), ["/api" + path]);
});

function assertJourney(milestones, correlationId, expected) {
  const events = milestones.filter(item => item.correlationId === correlationId)
    .sort((a, b) => a.sequence - b.sequence);
  assert.deepEqual(events, expected.map((event, index) => ({ event, sequence: index + 1, correlationId })));
}
