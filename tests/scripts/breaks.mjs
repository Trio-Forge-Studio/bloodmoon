// Ways to break a TypeScript program at random, and to make a broken one smaller, for `broken.mjs`.
import path from "node:path";
import { createRequire } from "node:module";

const ts = createRequire(path.join(import.meta.dirname, "../reference/roblox-ts/package.json"))("typescript");

const parse = (text, isTsx) => ts.createSourceFile(isTsx ? "a.tsx" : "a.ts", text, ts.ScriptTarget.ESNext, true);
/** What `make` gives, or nothing for a text that TypeScript itself fails on: nested too deep for it, or too broken. */
const attempt = make => {
	try {
		return make();
	} catch {
		return undefined;
	}
};
const cut = (text, from, to, by = "") => text.slice(0, from) + by + text.slice(to);

/** Every node of a tree that says something, and every list of nodes in it, each with its tree. */
function parts(tree) {
	const nodes = [];
	const lists = [];
	const visit = node => {
		if (node.end > node.getStart(tree)) nodes.push(node);
		ts.forEachChild(node, visit, list => {
			if (list.length > 0) lists.push(list);
			list.forEach(visit);
		});
	};
	visit(tree);
	return { nodes: nodes.slice(1), lists };
}
/** The tokens of a tree, in order. */
function tokens(tree) {
	const out = [];
	const visit = node => {
		const children = node.getChildren(tree);
		if (children.length > 0) return children.forEach(visit);
		if (node.end > node.getStart(tree)) out.push([node.getStart(tree), node.end]);
	};
	visit(tree);
	return out;
}
/** Where the node at `i` of a list is, from and to, with a comma beside it. */
function withoutAt(text, tree, list, i) {
	const start = list[i].getStart(tree);
	const after = /^\s*,/.exec(text.slice(list[i].end, list[i].end + 40));
	if (after) return [start, list[i].end + after[0].length];
	const before = /,\s*$/.exec(text.slice(Math.max(0, start - 40), start));
	return [start - (before && i > 0 ? before[0].length : 0), list[i].end];
}
const without = (text, tree, list, i) => cut(text, ...withoutAt(text, tree, list, i));
const swapped = (text, [a, b], [c, d]) => text.slice(0, a) + text.slice(c, d) + text.slice(b, c) + text.slice(a, b) + text.slice(d);

/** What a node may do without, with the token before it that goes along. */
const SPARE = { type: /(:|=>|=|\bis|\bas|\bsatisfies)\s*$/, initializer: /=\s*$/, constraint: /\b(extends|in)\s*$/, default: /=\s*$/, body: /$/, name: /$/, expression: /$/, questionToken: /$/, exclamationToken: /$/, dotDotDotToken: /$/, asteriskToken: /$/, qualifier: /$/, moduleSpecifier: /$/, propertyName: /$/, elseStatement: /\belse\s*$/, thisArg: /$/ };
const WORDS = [["const", "let", "var"], ["interface", "class", "enum", "namespace"], ["extends", "implements"], ["get", "set"], ["export", "declare", "import"], ["public", "private", "static", "abstract", "readonly"], ["keyof", "typeof", "unique"], ["string", "number", "never", "any", "undefined", "this"], ["return", "yield", "await", "throw"], ["break", "continue"], ["for", "while", "if"], ["in", "of"], ["true", "null"], ["super", "this"]];

/** The brackets that `text` leaves open, closed: editors write them as soon as one opens. */
function closers(text) {
	const open = [];
	for (const c of text) {
		if ("([{".includes(c)) open.push(")]}"["([{".indexOf(c)]);
		else if (c === open.at(-1)) open.pop();
	}
	return open.reverse().join("");
}
/** What someone makes who types: a letter goes, or a line is there by half. */
const typing = ({ below, pick }, other) => {
	/** The start of `line`, with what an editor closes by itself, now and then. */
	const half = line => {
		const start = line.slice(0, 1 + below(line.length));
		return below(2) === 0 ? start : start + closers(start);
	};
	const lineOf = text => {
		const lines = text.split("\n").filter(l => l.trim().length > 1);
		return lines.length === 0 ? undefined : pick(lines);
	};
	const atEnd = (text, line) => (line === undefined ? undefined : `${text.trimEnd()}\n${half(line)}${pick(["", "\n"])}`);
	return {
		"a character gone": text => {
			const at = below(text.length);
			return cut(text, at, at + 1);
		},
		"half a line at the end": text => atEnd(text, lineOf(text)),
		"half a line of another program at the end": text => (other === undefined ? undefined : atEnd(text, lineOf(other()))),
		"a line half written": text => {
			const all = [...text.matchAll(/[^\n]{2,}/g)];
			if (all.length === 0) return undefined;
			const m = pick(all);
			return cut(text, m.index, m.index + m[0].length, half(m[0]));
		},
		"half a line before another": text => {
			const line = lineOf(text);
			const all = [...text.matchAll(/^/gm)];
			return line === undefined ? undefined : insert(text, pick(all).index, `${half(line)}\n`);
		},
	};
};
const insert = (text, at, what) => cut(text, at, at, what);

/** The ways: each makes another text of `text`, or nothing when there is nothing of its kind. */
const ways = ({ below, pick }, other) => {
	const ofTokens = change => (text, tree) => {
		const all = tokens(tree);
		return all.length < 3 ? undefined : change(text, all, below(all.length - 1));
	};
	const ofLists = (least, change) => (text, tree, { lists }) => {
		const some = lists.filter(l => l.length >= least);
		if (some.length === 0) return undefined;
		const list = pick(some);
		return change(text, tree, list, below(list.length - least + 1));
	};
	const another = is => (text, tree, { nodes }) => {
		const some = nodes.filter(is);
		if (some.length < 2) return undefined;
		const [a, b] = [pick(some), pick(some)];
		return cut(text, a.getStart(tree), a.end, b.getText(tree));
	};
	const isValue = n => ts.isExpression(n) && !(ts.isIdentifier(n) && n.parent.name === n) && !ts.isExpressionWithTypeArguments(n);
	const isType = n => ts.isTypeNode(n) && !ts.isExpressionWithTypeArguments(n);
	return {
		"a token left out": ofTokens((text, all, i) => cut(text, ...all[i])),
		"a token twice": ofTokens((text, all, i) => cut(text, all[i][1], all[i][1], ` ${text.slice(...all[i])}`)),
		"two tokens swapped": ofTokens((text, all, i) => swapped(text, all[i], all[i + 1])),
		"another word": text => {
			const found = [...text.matchAll(/\b[a-z]+\b/g)].filter(m => WORDS.some(w => w.includes(m[0])));
			if (found.length === 0) return undefined;
			const m = pick(found);
			return cut(text, m.index, m.index + m[0].length, pick(WORDS.find(w => w.includes(m[0]))));
		},
		"cut off": text => text.slice(0, below(text.length)),
		// As it is while someone types.
		"the rest of a line gone": ofTokens((text, all, i) => cut(text, all[i][1], text.indexOf("\n", all[i][1]) < 0 ? text.length : text.indexOf("\n", all[i][1]))),
		"another name at its declaration": (text, tree, { nodes }) => {
			const some = nodes.filter(n => ts.isIdentifier(n) && n.parent.name === n && !ts.isPropertyAccessExpression(n.parent));
			if (some.length === 0) return undefined;
			const one = pick(some);
			return cut(text, one.getStart(tree), one.end, below(3) === 0 ? pick(some).text : `${one.text}Z`);
		},
		"another name": another(ts.isIdentifier),
		"a part taken away": (text, tree, { nodes }) => {
			const some = nodes.flatMap(n => Object.keys(SPARE).filter(k => n[k]?.end > n[k]?.pos && n[k].parent === n).map(k => [k, n[k]]));
			if (some.length === 0) return undefined;
			const [key, one] = pick(some);
			const start = one.getStart(tree);
			return cut(text, start - (SPARE[key].exec(text.slice(0, start))?.[0].length ?? 0), one.end);
		},
		"no modifier": (text, tree, { nodes }) => {
			const some = nodes.filter(ts.isModifier);
			if (some.length === 0) return undefined;
			const one = pick(some);
			return cut(text, one.getStart(tree), one.end);
		},
		"one of a list left out": ofLists(1, without),
		"one of a list twice": ofLists(1, (text, tree, list, i) => cut(text, list[i].end, list[i].end, `${/^\s*,|,\s*$/.test(text.slice(list[i].end)) || ts.isParameter(list[i]) || (ts.isExpression(list[i]) && list[i].parent.arguments === list) ? "," : ""}\n${list[i].getText(tree)}`)),
		"two of a list swapped": ofLists(2, (text, tree, list, i) => swapped(text, [list[i].getStart(tree), list[i].end], [list[i + 1].getStart(tree), list[i + 1].end])),
		"another value": another(isValue),
		"another type": another(isType),
		"another member": another(n => ts.isClassElement(n) || ts.isTypeElement(n)),
		"another statement": another(n => ts.isStatement(n) && !ts.isBlock(n)),
		"a statement of another program": (text, tree) => {
			if (other === undefined) return undefined;
			const from = parse(other(), true);
			if (from.statements.length === 0) return undefined;
			const at = tree.statements.length > 0 ? pick(tree.statements).end : 0;
			return cut(text, at, at, `\n${pick(from.statements).getText(from)}\n`);
		},
	};
};
// What does not parse is hardly checked, so those that mostly parse come more often.
const RARE = new Set(["a token left out", "a token twice", "two tokens swapped", "cut off"]);

/**
 * Breaks `text` in one to four places: `[text, what was done]`. `other` gives the text of another program to take
 * from. With `isTyped`, it is broken in one place or two, and only as someone does who types.
 */
export function broken(chance, text, isTsx = false, other = undefined, isTyped = false) {
	const all = isTyped ? typing(chance, other) : { ...ways(chance, other), ...typing(chance, other) };
	const names = Object.keys(all).flatMap(n => (RARE.has(n) ? [n] : [n, n, n]));
	const done = [];
	for (let n = 1 + chance.below(isTyped ? 2 : 4), tries = 0; n > 0 && tries < 20; tries++) {
		const name = chance.pick(names);
		const next = attempt(() => {
			const tree = parse(text, isTsx);
			return all[name](text, tree, parts(tree));
		});
		if (next === undefined || next === text) continue;
		text = next;
		done.push(name);
		n--;
	}
	return [text, done.join(", ")];
}

/**
 * Smaller texts than `text` that may still go wrong the same way, those that lose the most first. Each is a function
 * that makes it, as there may be thousands.
 */
export function smaller(text, isTsx = false) {
	/** By what is cut: from where, to where, and what comes there. */
	const cuts = new Map();
	const add = (from, to, by = "") => void (by.length < to - from && cuts.set(`${from} ${to} ${by}`, [from, to, by]));
	const lines = [...text.matchAll(/^/gm)].map(m => m.index);
	lines.push(text.length);
	for (let size = lines.length >> 1; size >= 1; size >>= 1) {
		for (let at = 0; at + 1 < lines.length; at += size) add(lines[at], lines[Math.min(at + size, lines.length - 1)]);
	}
	const names = new Set();
	attempt(() => cutParts(text, isTsx, add, names));
	const all = [...cuts.values()].map(([from, to, by]) => [to - from - by.length, () => cut(text, from, to, by)]);
	for (const name of names) {
		const short = "abcdefghijklmnopqrstuvwxyz".split("").find(l => !new RegExp(`\\b${l}\\b`).test(text));
		if (short) all.push([1, () => text.replaceAll(new RegExp(`\\b${name.replaceAll("$", "\\$")}\\b`, "g"), short)]);
	}
	return all.sort((a, b) => b[0] - a[0]).map(([, make]) => make);
}

/** Tells `add` of each part of the tree of `text` that can go, or give way to a smaller one, and puts long names in `names`. */
function cutParts(text, isTsx, add, names) {
	const tree = parse(text, isTsx);
	const { nodes, lists } = parts(tree);
	for (const list of lists) for (let i = 0; i < list.length; i++) add(...withoutAt(text, tree, list, i));
	for (const node of nodes) {
		const start = node.getStart(tree);
		const before = /(:|=>|=|\bextends|\bin|\belse|\?|!|\.\.\.)\s*$/.exec(text.slice(Math.max(0, start - 40), start));
		add(start, node.end);
		if (before) add(start - before[0].length, node.end);
		// A node in the place of the one around it.
		ts.forEachChild(node, child => add(start, node.end, child.getText(tree)));
		if (ts.isBlock(node)) add(start, node.end, text.slice(start + 1, node.end - 1));
		if (ts.isExpression(node)) add(start, node.end, "0");
		if (ts.isTypeNode(node)) add(start, node.end, "any");
		if (ts.isIdentifier(node) && node.text.length > 2) names.add(node.text);
	}
}
