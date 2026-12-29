import assert from "node:assert/strict";
import { test } from "node:test";
import { type Lines, luauOf, sourceOf } from "../src/lines.ts";

// A class on line 3 with a method on line 5, and what the file exports.
const LINES: Lines = [[2, 1], [3, 3], [6, 5], [8, 3], [10, 0]];

test("a line of TypeScript has the Luau of its statement", () => {
	assert.deepEqual(luauOf(LINES, 1, 12), [[2, 2]]);
	assert.deepEqual(luauOf(LINES, 2, 12), [[2, 2]]);
	assert.deepEqual(luauOf(LINES, 4, 12), [[3, 5], [8, 9]]);
	assert.deepEqual(luauOf(LINES, 9, 12), [[6, 7]]);
	assert.deepEqual(luauOf([[2, 4]], 5, 12), [[2, 12]]);
	assert.deepEqual(luauOf([[2, 4]], 3, 12), []);
	assert.deepEqual(luauOf([], 3, 12), []);
});

test("a line of Luau has the line of TypeScript it comes from", () => {
	assert.deepEqual([1, 2, 5, 6, 9, 10, 11].map(line => sourceOf(LINES, line)), [undefined, 1, 3, 5, 3, undefined, undefined]);
});
