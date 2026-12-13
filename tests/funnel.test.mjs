import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function readRepoFile(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

test("home page shows the open-to-work ask and referral link", () => {
  const html = readRepoFile("index.html");

  assert.match(html, /Open to senior software engineering roles/);
  assert.match(html, /href="\/refer\/"/);
  assert.match(html, /data-funnel-cta="refer"/);
});

test("referral page leads with the ask and puts actions before personalization", () => {
  const html = readRepoFile("refer/index.html");

  assert.match(html, /Hiring, or know a team that is\?/);
  assert.match(html, /id="copy-page-link"/);

  const ctaIndex = html.indexOf('id="ctas"');
  const formIndex = html.indexOf('id="personalize"');
  assert.ok(ctaIndex >= 0, "referral actions section is missing");
  assert.ok(formIndex >= 0, "personalization section is missing");
  assert.ok(ctaIndex < formIndex, "referral actions must appear before the form");
});

test("referral copy uses the canonical domain and positioning brief", () => {
  const html = readRepoFile("refer/index.html");
  const script = readRepoFile("assets/refer.js");

  assert.doesNotMatch(html, /WorkTango/);
  assert.doesNotMatch(script, /WorkTango/);
  assert.doesNotMatch(script, /olitreadwell\.github\.io/);
  assert.match(script, /https:\/\/olitreadwell\.com\/refer\//);
  assert.match(script, /20% page-load reduction/);
  assert.doesNotMatch(script, /30% page-load reduction/);
});
