import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function page(name) {
  // Ignore serialized React payloads. Only HTML available before JS counts.
  return readFileSync(new URL(`../.next/server/app/${name}.html`, import.meta.url), "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function data(name) {
  const path = `../src/app/reactedge/frenchtutor/contracts/${name}.json`;
  return JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
}

test("all pages contain the carousel and menu links", () => {
  const slides = data("usp/default").data.slides;
  for (const name of ["index", "lessons", "culture", "contact", "teach-with-us", "privacy", "tutor-landing"]) {
    const html = page(name);
    assert.equal(html.match(/data-usp-slide=/g)?.length, slides.length, name);
    assert.match(html, /<nav[^>]*>.*?href="\/lessons#beginner".*?<\/nav>/s);
  }
});

test("FAQ answers are included in each page's HTML", () => {
  for (const name of ["home", "lessons", "culture", "contact"]) {
    const html = page(name === "home" ? "index" : name);
    const questions = data(`categoryfaq/categories/${name}`);
    assert.equal(html.match(/<summary>[^<]+<\/summary><p class="categoryfaq__answer">[^<]+/g)?.length, questions.length, name);
  }
});

test("the tutor list and all four vocabulary previews are rendered", () => {
  const home = page("index");
  assert.equal(home.match(/class="sellerCard\b/g)?.length, data("sellerfinder/default").data.sellers.length);
  assert.match(home, /<h2>Daily French Challenge<\/h2>/);
  assert.equal(page("lessons").match(/<p lang="fr">[^<]+/g)?.length, 3);
});

test("both enquiry forms contain their fields before Turnstile loads", () => {
  for (const [name, variant] of [["contact", "default"], ["teach-with-us", "becometutor"]]) {
    const html = page(name);
    const { title, fields } = data(`contactus/${variant}`).data;
    assert.ok(html.includes(`>${title}</h2>`));
    assert.equal(html.match(/data-contact-field=/g)?.length, fields.length);
    assert.match(html, /<fieldset disabled/);
  }
});
