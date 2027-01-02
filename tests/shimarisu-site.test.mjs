import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("index.html pricing, JSON-LD SoftwareApplication, compare links, work scenes, and labels", () => {
  const html = read("public/index.html");
  assert.match(html, /7,980円/);
  assert.doesNotMatch(html, /aria-label="しまりすくんの画面"/);
  assert.match(html, /https:\/\/dakeapp\.com\/apps\/pdf-merge\//);
  assert.match(html, /https:\/\/store\.dakeapp\.com\/product\/\?id=DAKE_Pack_Document/);
  assert.match(html, /https:\/\/shimarisu-fudosan\.com\/work\/contract-pdf-workflow\//);
  assert.match(html, /https:\/\/shimarisu-fudosan\.com\/work\/two-month-a4-schedule\//);
  assert.match(html, /https:\/\/shimarisu-fudosan\.com\/work\/email-misdelivery-prevention\//);
  assert.match(html, /data-market-cta-id="shimarisu_v2_lp_hero"/);
  assert.doesNotMatch(html, /順次掲載します/);
  for (const shot of ["ui-01-home.webp", "ui-02-docs.webp", "ui-03-calendar.webp", "ui-04-mail.webp"]) {
    assert.ok(fs.existsSync(path.join(ROOT, "public/assets", shot)), `Missing screenshot asset ${shot}`);
    assert.match(html, new RegExp(`/assets/${shot.replace(".", "\\.")}`));
  }

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, "Missing JSON-LD block");
  const ld = JSON.parse(ldMatch[1]);
  assert.ok(Array.isArray(ld["@graph"]), "Expected @graph array in JSON-LD");
  const app = ld["@graph"].find((item) => item["@type"] === "SoftwareApplication");
  assert.ok(app, "Missing SoftwareApplication node");
  assert.equal(app.operatingSystem, "Windows 11");
  assert.equal(app.offers?.price, "7980");
  assert.equal(app.offers?.priceCurrency, "JPY");
  assert.equal(app.creator?.["@id"], "https://yukihikokikuta.com/#person");
});

test("guide, observer-bootstrap, and UTF-8 integrity", () => {
  const guide = read("public/guide/index.html");
  assert.match(guide, /data-market-cta-id="shimarisu_v2_guide"/);
  assert.match(guide, /再ダウンロード/);
  const ldMatch = guide.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch);
  JSON.parse(ldMatch[1]);

  const bootstrap = read("public/assets/observer-bootstrap.js");
  assert.doesNotMatch(bootstrap, /\/policy\//);
  assert.match(bootstrap, /https:\/\/peakheadz\.com\/privacy\//);

  for (const rel of ["public/index.html", "public/guide/index.html", "public/about/index.html", "public/assets/observer-bootstrap.js"]) {
    const content = read(rel);
    assert.equal(content.includes("\ufffd"), false, `U+FFFD found in ${rel}`);
    assert.equal(/[\u3040-\u30ff\u4e00-\u9fff]\?[\u3040-\u30ff\u4e00-\u9fff]/.test(content), false, `Mojibake ? in ${rel}`);
  }
});
