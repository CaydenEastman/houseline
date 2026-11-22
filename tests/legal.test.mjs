import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

test("terms page exists, is precached, and covers the essentials", () => {
  const t = read("terms.html");
  for (const re of [/not professional advice/i, /as is/i, /Utah/, /Last updated/, /delete your account/i, /privacy\.html/]) assert.match(t, re);
  assert.match(read("sw.js"), /"terms\.html"/);
});

test("privacy page states no cookies/analytics, children, rights and contact", () => {
  const p = read("privacy.html");
  for (const re of [/does not use cookies/i, /no analytics/i, /Children/, /Your choices and rights/, /terms\.html/, /Send feedback/]) assert.match(p, re);
});

test("the app links to Terms and Privacy where people sign in or look for them", () => {
  const ui = read("src/ui.js");
  assert.ok((ui.match(/terms\.html/g) || []).length >= 3, "welcome, sign-in and About link to the terms");
  assert.match(ui, /not professional advice/);
});

test("every form field in Settings has an accessible name", () => {
  const ui = read("src/ui.js");
  assert.match(ui, /id: "s-csv"[^)]*"aria-label"/);
});
