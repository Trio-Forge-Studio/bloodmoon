// The differences from stock roblox-ts that a compiler documents as deliberate, recognized in a
// file it wrote. A file that differs only in these ways is right; any other difference is not.
//
// - `jsx-order`: rbxts-rs fixes the order roblox-ts evaluates a JSX element in. When a later
//   attribute or child has statements of its own, it first stores the attribute table, or the tag,
//   in a local (`local _attributes = { … }`) instead of writing it inline. Its README: "Deliberate
//   differences from stock"; its manifest: `crates/rbxts_bench/parity/divergences.json`.
// - `ts7-order`: TypeScript 7 orders the members of a union, and the properties a plugin is given,
//   differently from TypeScript 5. Flamework's generated guards and id lists then list the same
//   items in another order. rbxts-rs's README: "rbxts-rs follows TypeScript 7.1".
//
// Each check rewrites both texts into a form where the deliberate difference disappears and
// compares what is left, ignoring only whitespace. Each is narrow on purpose: when unsure, a file
// is "different".

const HEADER = /^-- Compiled with roblox-ts v\S+\r?\n/;

/** Puts each captured `local _attributes = …` (or `_tag`) back where it is used. */
function inlineJsxCaptures(text) {
	const lines = text.split("\n");
	const out = [];
	const pending = new Map();
	for (let i = 0; i < lines.length; i++) {
		const open = /^(\t*)local (_(?:attributes|tag)(?:_\d+)?) = (.*)$/.exec(lines[i]);
		if (open) {
			const [, indent, name, rest] = open;
			let value = rest;
			if (rest === "{") {
				const body = [];
				while (++i < lines.length && lines[i] !== `${indent}}`) body.push(lines[i]);
				value = `{${body.join("\n")}}`;
			}
			pending.set(name, value);
			continue;
		}
		let line = lines[i];
		for (const [name, value] of pending) {
			const use = new RegExp(`\\b${name}\\b(?=[,)])`);
			if (use.test(line)) {
				line = line.replace(use, () => value);
				pending.delete(name);
			}
		}
		out.push(line);
	}
	return pending.size === 0 ? out.join("\n") : text;
}

/** Sorts the items of every list of string literals, and every run of `key = value,` lines. */
function sortOrderSensitive(text) {
	const lists = text.replace(/\{ ("(?:[^"\\]|\\.)*"(?:, "(?:[^"\\]|\\.)*")+) \}/g, (_, items) => `{ ${items.split(", ").sort().join(", ")} }`);
	const lines = lists.split("\n");
	const out = [];
	for (let i = 0; i < lines.length; ) {
		const field = /^(\t+)[\w"[\]]+ = [^\n]*,$/;
		const indent = field.exec(lines[i])?.[1];
		if (indent === undefined) {
			out.push(lines[i++]);
			continue;
		}
		const run = [];
		while (i < lines.length && field.exec(lines[i])?.[1] === indent) run.push(lines[i++]);
		out.push(...run.sort());
	}
	return out.join("\n");
}

const KINDS = {
	"jsx-order": inlineJsxCaptures,
	"ts7-order": sortOrderSensitive,
};

const squeeze = text => text.replace(HEADER, "").replace(/\s+/g, "");

/**
 * The documented kinds, among `allowed`, that account for every difference between `got` and
 * `want`, or `undefined` when they do not.
 */
export function explain(got, want, allowed) {
	// A difference in whitespace alone is no documented kind.
	if (squeeze(got) === squeeze(want)) return undefined;
	const kinds = allowed.filter(k => KINDS[k]);
	// Every subset, smallest first, so that a file is put down to the fewest kinds.
	const subsets = [[]];
	for (const kind of kinds) for (const s of [...subsets]) subsets.push([...s, kind]);
	subsets.sort((a, b) => a.length - b.length);
	for (const subset of subsets.slice(1)) {
		const apply = text => subset.reduce((t, k) => KINDS[k](t), text);
		if (squeeze(apply(got)) === squeeze(apply(want))) return subset;
	}
	return undefined;
}

export const DOCUMENTED = Object.keys(KINDS);
