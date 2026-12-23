// Changed copies of the fixtures: small edits that often keep the types right, and damage.
import fs from "node:fs";
import path from "node:path";
import { random } from "./gen.mjs";
import { edits } from "./shrink.mjs";

const golden = path.join(import.meta.dirname, "..");
const fixtures = fs.readdirSync(golden).filter(f => f.endsWith(".ts")).map(f => fs.readFileSync(path.join(golden, f), "utf8"));

/** A fixture with a few expressions simplified, repeated, swapped or wrapped. */
export function mutate(ts, seed) {
	const rand = random(seed);
	const pick = list => list[Math.floor(rand() * list.length)];
	let text = pick(fixtures);
	for (let i = 1 + Math.floor(rand() * 6); i > 0; i--) {
		const smaller = rand() < 0.4 ? edits(ts, text) : [];
		if (smaller.length > 0) {
			const [from, to, by] = pick(smaller);
			text = text.slice(0, from) + by + text.slice(to);
			continue;
		}
		const file = ts.createSourceFile("x.ts", text, ts.ScriptTarget.ESNext, true);
		const found = [];
		const visit = node => {
			const isName = node.parent && (node.parent.name === node || node.parent.propertyName === node);
			if (ts.isExpressionNode(node) && !isName) found.push(node);
			node.forEachChild(visit);
		};
		visit(file);
		if (found.length === 0) break;
		const at = pick(found);
		const mine = at.getText(file);
		const other = pick(found).getText(file);
		const by = pick([
			() => other,
			() => other,
			() => `(${mine})`,
			() => `${mine} ?? ${other}`,
			() => `(${mine} || ${other})`,
			() => `(${mine} && ${other})`,
			() => `(${other} ? ${mine} : ${mine})`,
			() => `[${mine}, ${other}]`,
			() => `(() => ${mine})()`,
			() => `(${mine} as ${pick(["number", "string", "unknown"])})`,
			() => `!${mine}`,
			() => `\`\${${mine}}\``,
		])();
		text = text.slice(0, at.getStart(file)) + by + text.slice(at.end);
	}
	return text;
}

/** A fixture cut short, with characters or tokens lost, repeated or replaced, or nested deep. */
export function damage(ts, seed) {
	const rand = random(seed);
	const int = n => Math.floor(rand() * n);
	let text = fixtures[int(fixtures.length)];
	const start = int(text.length);
	// A short piece keeps later problems from hiding behind the first.
	if (rand() < 0.5) text = text.slice(start, start + 20 + int(400));
	const tokens = text.match(/\w+|\s+|[^\w\s]/gu) ?? [];
	for (let i = int(4); i > 0; i--) {
		const at = int(tokens.length);
		switch (int(6)) {
			case 0: tokens.splice(at, 1 + int(3)); break;
			case 1: tokens.splice(at, 0, ...tokens.slice(at, at + 1 + int(5))); break;
			case 2: tokens.splice(at, 1, tokens[int(tokens.length)] ?? ""); break;
			case 3: tokens.splice(at, 0, ["`", "${", "}", "\"", "'", "/*", "//", "\\", "<", "(", "[", "{", "=>", "?.", "#", "@", "\0", "\ufeff", "\u2028", "\ud83d\ude00", "0x", "1e", "...", "\r"][int(24)]); break;
			case 4: tokens.splice(at, 0, String.fromCodePoint(int(0x3000))); break;
			default: {
				const [open, close] = [["(", ")"], ["[", "]"], ["{", "}"], ["-", ""], ["!", ""], ["f(", ")"], ["a ? b : ", ""], ["`${", "}`"], ["() => ", ""], ["if (a) ", ""], ["a.", ""], ["{ a: ", "}"], ["x + ", ""], ["Array<", ">"]][int(14)];
				const deep = 10 ** (1 + int(3));
				tokens.splice(at, 0, open.repeat(deep), tokens[at] ?? "", close.repeat(rand() < 0.7 ? deep : int(deep)));
			}
		}
	}
	return tokens.join("");
}
