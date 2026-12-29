// Changed copies of the fixtures: small edits that mostly keep the types right, and damage.
import fs from "node:fs";
import path from "node:path";
import { random } from "./gen.mjs";

const golden = path.join(import.meta.dirname, "../fixtures");
const fixtures = fs.readdirSync(golden).filter(f => f.endsWith(".ts")).map(f => fs.readFileSync(path.join(golden, f), "utf8"));

/** By fixture: `[expression, text]`, for those another of its type can stand in for. */
const places = new Map();
let whole;

/** The expressions of a fixture that are read, not assigned or named. */
function readable(ts, typed, at) {
	if (places.has(at)) return places.get(at);
	whole ??= typed(fixtures);
	const file = whole.files[at];
	const found = [];
	const visit = node => {
		const up = node.parent;
		const isName = up && (up.name === node || up.propertyName === node || ts.isExpressionWithTypeArguments(up) || ts.isExportAssignment(up));
		const written = up && ((ts.isBinaryExpression(up) && up.left === node && ts.isAssignmentOperator(up.operatorToken.kind))
			|| ts.isDeleteExpression(up) || ts.isPostfixUnaryExpression(up) || ts.isPrefixUnaryExpression(up) || ts.isSpreadElement(up) || ts.isForOfStatement(up));
		if (ts.isExpressionNode(node) && !isName && !written && node.kind !== ts.SyntaxKind.SuperKeyword) found.push(node);
		if (!ts.isTypeNode(node)) node.forEachChild(visit);
	};
	visit(file);
	places.set(at, found);
	return found;
}

/** Whether the names in `node` mean the same at `at`. */
function sees(ts, node, at) {
	const { checker } = whole;
	let same = true;
	const visit = x => {
		if (x.kind === ts.SyntaxKind.ThisKeyword || ts.isAwaitExpression(x) || ts.isYieldExpression(x)) same = false;
		if (ts.isIdentifier(x) && ts.isExpressionNode(x)) {
			const sym = checker.getSymbolAtLocation(x);
			const own = sym?.declarations?.some(d => d.getSourceFile() === node.getSourceFile() && d.pos >= node.pos && d.end <= node.end);
			if (!own && checker.resolveName(x.text, at, ts.SymbolFlags.Value, false) !== sym) same = false;
		}
		if (same) x.forEachChild(visit);
	};
	visit(node);
	return same;
}

/** A fixture with a few expressions swapped for others of their type, repeated or wrapped. */
export function mutate(ts, typed, seed) {
	const rand = random(seed);
	const pick = list => list[Math.floor(rand() * list.length)];
	const at = Math.floor(rand() * fixtures.length);
	const found = readable(ts, typed, at);
	if (found.length === 0) return fixtures[at];
	const { checker, files } = whole;
	const file = files[at];
	const kindOf = node => checker.getTypeAtLocation(node);
	const others = node => {
		const want = kindOf(node);
		for (let i = 0; i < 40; i++) {
			const other = pick(found);
			if (other !== node && checker.isTypeAssignableTo(kindOf(other), want) && sees(ts, other, node)) return other.getText(file);
		}
		return node.getText(file);
	};
	const edits = [];
	for (let i = 1 + Math.floor(rand() * 5); i > 0; i--) {
		const node = pick(found);
		const [from, to] = [node.getStart(file), node.end];
		if (edits.some(e => from < e[1] && to > e[0])) continue;
		const mine = node.getText(file);
		const by = pick([
			() => others(node),
			() => others(node),
			() => others(node),
			() => `(${others(node)})`,
			() => `(${pick(found.filter(x => sees(ts, x, node))).getText(file)} ? ${mine} : ${others(node)})`,
			() => `(${mine} ?? ${others(node)})`,
			() => `(${mine} || ${others(node)})`,
			() => `(${mine} && ${others(node)})`,
			() => `[${others(node)}, ${mine}][1]`,
			() => `(() => ${mine.startsWith("{") ? `(${mine})` : mine})()`,
			() => `(${mine} as ${checker.typeToString(kindOf(node))})`,
			() => `(${mine})!`,
		])();
		edits.push([from, to, by]);
	}
	let text = fixtures[at];
	for (const [from, to, by] of edits.sort((x, y) => y[0] - x[0])) text = text.slice(0, from) + by + text.slice(to);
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
