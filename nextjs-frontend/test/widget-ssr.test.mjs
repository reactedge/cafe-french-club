import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function page(name) {
  // Ignore serialized React payloads. Only HTML available before JS counts.
  return readFileSync(new URL(`../.next/server/app/${name}.html`, import.meta.url), "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function data(name) {
  const path = `../src/app/reactedge/contracts/${name}.json`;
  return JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
}

test("menu siblings have unique keys in the exported data", () => {
  function checkItems(items) {
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
    for (const item of items) checkItems(item.children);
  }
  checkItems(data("megamenu/data"));
});

test("all pages contain the carousel and menu links", () => {
  const slides = data("usp/default").data.slides;
  const links = data("megamenu/data").flatMap(item =>
    item.children.length ? item.children.map(child => child.url) : [item.url]
  );
  for (const name of ["index", "lessons", "culture", "contact", "teach-with-us", "privacy"]) {
    const html = page(name);
    assert.equal(html.match(/data-usp-slide=/g)?.length, slides.length, name);
    // MegaMenu renders nested nav elements for dropdowns.
    const menu = html.match(/<nav aria-label="Main navigation">.*?<\/header>/s)?.[0];
    assert.ok(menu, name);
    for (const url of links) assert.ok(menu.includes(`href="${url}"`), `${name} missing ${url}`);
  }
});

test("FAQ answers are included in each page's HTML", () => {
  for (const name of ["home", "lessons", "culture", "contact"]) {
    const html = page(name === "home" ? "index" : name);
    const questions = data(`categoryfaq/categories/${name}`);
    assert.equal(html.match(/<summary>[^<]+<\/summary><p class="categoryfaq__answer">[^<]+/g)?.length, questions.length, name);
  }
});

test("the homepage previews the daily puzzle and keeps the New Year offer", () => {
  const home = page("index");
  assert.equal(home.match(/<h2>Puzzle of the Day<\/h2>/g)?.length, 1);
  assert.match(home, /Enable JavaScript to play the daily puzzle/);
  assert.match(home, /Make 2027 your French year/);
  const offer = home.match(/<section aria-labelledby="new-year-offer-title".*?<\/section>/s)?.[0] ?? "";
  assert.equal(offer.match(/<li\b/g)?.length, 6);
  assert.doesNotMatch(offer, /<details/);
  assert.doesNotMatch(home, /Christmas|gift vouchers/i);
});

test("the tutor map uses the configured SellerFinder URL", async (t) => {
  const previous = process.env;
  t.after(() => { process.env = previous; });
  const url = "https://directory.example/members?directory=tutors";
  process.env = {
    ...previous,
    NEXT_PUBLIC_GOOGLE_API_KEY: "test-key",
    NEXT_PUBLIC_SELLERFINDER_URL: ` ${url} `,
  };
  const { mapRuntime } = await import("../src/app/reactedge/runtime.ts");
  assert.equal(mapRuntime.integrations.directoryApi.url, url);
  process.env.NEXT_PUBLIC_SELLERFINDER_URL = " ";
  const missing = await import("../src/app/reactedge/runtime.ts?missing");
  assert.equal(missing.mapRuntime, undefined);
});

test("the finder uses the directory API without embedded tutor profiles", () => {
  const contract = data("sellerfinder/default");
  assert.deepEqual(contract.integration.requires, ["googleMaps", "directoryApi"]);
  assert.ok(!("sellers" in contract.data));
  const home = page("index");
  assert.match(home, /Loading tutor map…|The tutor directory is currently unavailable/);
  assert.doesNotMatch(home, /sellerCard|tutor-landing|tutor-001/);
});

test("all four vocabulary previews are rendered", () => {
  const home = page("index");
  assert.match(home, /<h2>Daily French Challenge<\/h2>/);
  assert.equal(page("lessons").match(/<p lang="fr">[^<]+/g)?.length, 3);
});

test("both enquiry contracts target the shared Contact API and preserve fields and categories", () => {
  const cases = [
    ["default", ["one-to-one", "group", "availability", "general"]],
    ["becometutor", ["tutor-online", "tutor-in-person", "tutor-both", "tutor-unsure"]],
  ];
  for (const [variant, categories] of cases) {
    const contract = data(`contactus/${variant}`);
    assert.equal(contract.data.endpoint, "https://contact.reactedge.net/service/send/message", variant);
    assert.deepEqual(contract.data.categories.map(({ value }) => value), categories, variant);
    assert.deepEqual(contract.data.fields.map(({ name, required }) => [name, required]),
      [["name", true], ["email", true], ["message", true]], variant);
    assert.deepEqual(contract.integration.requires, ["cloudflare"], variant);
  }
});

test("both enquiry forms contain their fields before Turnstile loads", () => {
  for (const [name, variant] of [["contact", "default"], ["teach-with-us", "becometutor"]]) {
    const html = page(name);
    const { title, fields, categories } = data(`contactus/${variant}`).data;
    assert.ok(html.includes(`>${title}</h2>`));
    assert.equal(html.match(/data-contact-field=/g)?.length, fields.length);
    assert.match(html, /<fieldset disabled/);
    for (const { value } of categories) assert.ok(html.includes(`value="${value}"`), `${name}: ${value}`);
  }
});

test("the game routes forward to loopback services", () => {
  const manifest = new URL("../.next/routes-manifest.json", import.meta.url);
  const { rewrites } = JSON.parse(readFileSync(manifest, "utf8"));
  assert.ok(!rewrites.afterFiles.some(rule => rule.source === "/api/members"));
  for (const route of ["puzzle", "v1/listenintent/evaluate", "v1/listenintent/journey", "word-route-per-level", "word-route-multi-levels"]) {
    const rule = rewrites.afterFiles.find(item => item.source === `/api/${route}`);
    assert.ok(rule, `Missing proxy for ${route}`);
    const url = new URL(rule.destination);
    assert.equal(url.hostname, "127.0.0.1");
    assert.equal(url.pathname, `/${route}`);
  }
});

test("Intent Listener shows the introduction before loading the game", () => {
  const home = page("index");
  assert.equal(home.match(/id="intent-listener-title"/g)?.length, 1);
  assert.match(home, /Play Intent Listener/);
  assert.match(home, /Enable JavaScript to play Intent Listener/);
  assert.doesNotMatch(home, /class="reactedge-listenintent"/);
  assert.deepEqual(data("listenintent/default").integration.requires, ["listenintentApi"]);
});
