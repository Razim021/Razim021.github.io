import assert from "node:assert/strict";
import { test } from "node:test";
import { site } from "../content/site.ts";
import { attention } from "./attention.ts";

const words = site.tagline.map((t) => t.word);
const rows = attention(site.tagline.map((t) => t.vector));

test("every vector has the same length, so no weight is NaN", () => {
  assert.equal(new Set(site.tagline.map((t) => t.vector.length)).size, 1);
  assert.ok(rows.flat().every(Number.isFinite));
});

test("is a square matrix whose rows sum to 1", () => {
  assert.equal(rows.length, words.length);
  for (const row of rows) {
    assert.equal(row.length, words.length);
    assert.ok(Math.abs(row.reduce((a, b) => a + b, 0) - 1) < 1e-9);
  }
});

test("related words attend to each other most", () => {
  const closest = (word: string) => {
    const i = words.indexOf(word);
    return words[rows[i].indexOf(Math.max(...rows[i].filter((_, j) => j !== i)))];
  };
  assert.equal(closest("machine"), "learning");
  assert.equal(closest("production"), "software.");
  assert.equal(closest("build"), "ship");
});
