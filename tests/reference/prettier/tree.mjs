// node tests/reference/prettier/tree.mjs FILE...             Prettier's tree of each file
// node tests/reference/prettier/tree.mjs --compare [FILE...]  where Bloodmoon's (`fmt --tree`) differs
//
// The tree is the one Prettier prints from: that of its TypeScript parser after
// `parse/postprocess`. Each line is a node: its property in the parent, its type, `locStart`,
// `locEnd` (and `/` the end with its semicolon when that is another), its name or operator, and
// what else is true of it. Must match `packages/format/src/tree.blood`. Without FILE: every fixture of tests/fixtures/.
import fs from "node:fs";
import path from "node:path";
import { prettier, bloodmoon, sources, bytes, summary } from "./lib.mjs";

const args = process.argv.slice(2);
const comparing = args[0] === "--compare";
if (comparing) args.shift();
const files = sources(args).filter(file => !file.endsWith(".json"));

const SKIP = new Set(["type", "range", "loc", "comments", "tokens", "parent", "__contentEnd", "start", "end", "extra"]);
const NAMED = ["name", "operator"];
const FLAGS = ["optional", "computed", "static", "readonly", "declare", "abstract", "override", "async", "generator", "definite", "shorthand", "method", "prefix", "await", "const", "in", "out", "type", "asserts", "public", "protected", "private", "tail", "selfClosing", "directive", "readonly+", "readonly-", "optional+", "optional-"];

/** `locEnd` of Prettier's `language-js/location`. */
function locEnd(node) {
	switch (node.type) {
		case "IfStatement":
			return locEnd(node.alternate ?? node.consequent);
		case "ForInStatement":
		case "ForOfStatement":
		case "ForStatement":
		case "LabeledStatement":
		case "WithStatement":
		case "WhileStatement":
			return locEnd(node.body);
		case "BreakStatement":
			return node.label ? locEnd(node.label) : locStart(node) + 5;
		case "ContinueStatement":
			return node.label ? locEnd(node.label) : locStart(node) + 8;
		case "DebuggerStatement":
			return locStart(node) + 8;
		case "VariableDeclaration":
			return locEnd(node.declarations.at(-1));
	}
	return node.__contentEnd ?? node.range[1];
}

function locStart(node) {
	const first = (node.declaration?.decorators ?? node.decorators)?.[0];
	return first ? Math.min(locStart(first), node.range[0]) : node.range[0];
}

const isNode = value => value && typeof value === "object" && typeof value.type === "string" && value.range;

function kindOf(node) {
	if (node.type !== "Literal") return node.type;
	if (node.regex) return "RegExpLiteral";
	if (node.bigint) return "BigIntLiteral";
	if (node.value === null) return "NullLiteral";
	return { string: "StringLiteral", number: "NumericLiteral", boolean: "BooleanLiteral" }[typeof node.value];
}

function shown(node, text) {
	let name = "";
	const flags = new Set();
	for (const [key, value] of Object.entries(node)) {
		if (SKIP.has(key)) continue;
		if (NAMED.includes(key) && typeof value === "string") name = value;
		else if (key === "kind") name = value === "init" || value === "method" ? "" : value;
		else if (key === "accessibility") value && flags.add(value);
		else if (key === "delegate") value && flags.add("generator");
		else if (key === "importKind" || key === "exportKind") value === "type" && flags.add("type");
		else if (key === "directive") value !== undefined && flags.add("directive");
		else if ((value === "+" || value === "-") && key !== "value") flags.add(key + value);
		else if (key === "phase" && value) flags.add("phase=" + value);
		else if (value === true && key !== "value" && key !== "global" && key !== "expression") flags.add(key);
	}
	if (node.type === "BooleanLiteral" || (node.type === "Literal" && typeof node.value === "boolean")) name = String(node.value);
	if (node.type === "MethodDefinition" && node.kind === "constructor") name = text.slice(...node.key.range);
	const known = FLAGS.filter(f => flags.has(f));
	const others = [...flags].filter(f => !FLAGS.includes(f));
	return (name === "" ? "" : ` name=${name}`) + [...known, ...others].map(f => ` ${f}`).join("");
}

/** The lines of a tree, whose children are sorted by where they are. */
export function treeOf(ast, text) {
	const at = bytes(text);
	const lines = [];
	const visit = (node, key, depth) => {
		const end = at(locEnd(node));
		const full = at(node.range[1]);
		lines.push(`${" ".repeat(depth)}${key} ${kindOf(node)} ${at(locStart(node))} ${end}${full === end ? "" : `/${full}`}${shown(node, text)}`);
		const kids = [];
		for (const [key, value] of Object.entries(node)) {
			if (SKIP.has(key)) continue;
			const name = key[0].toUpperCase() + key.slice(1);
			for (const one of Array.isArray(value) ? value : [value]) if (isNode(one)) kids.push([name, one]);
		}
		kids.sort((a, b) => locStart(a[1]) - locStart(b[1]) || locEnd(a[1]) - locEnd(b[1]) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
		for (const [key, one] of kids) visit(one, key, depth + 1);
	};
	visit(ast, "None", 0);
	return lines;
}

/** The same lines of `fmt --tree`, sorted the same way. */
function sorted(lines) {
	const root = { line: "", kids: [] };
	const stack = [root];
	for (const line of lines) {
		const depth = line.search(/[^ ]/);
		const [key, kind, start, end] = line.trim().split(" ");
		const node = { line, key, kind, start: +start, end: parseInt(end), kids: [] };
		stack.length = depth + 1;
		stack[depth].kids.push(node);
		stack.push(node);
	}
	const out = [];
	const visit = node => {
		if (node.line && node.kind !== "Hole") out.push(node.line);
		node.kids.sort((a, b) => a.start - b.start || a.end - b.end || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
		node.kids.forEach(visit);
	};
	visit(root);
	return out;
}

const parsed = async (file, text) => (await prettier.__debug.parse(text, { filepath: file, parser: "typescript" }, { massage: false })).ast;

if (!comparing) {
	for (const file of files) {
		const text = fs.readFileSync(file, "utf8").replace(/^﻿/, "").replace(/\r\n?/g, "\n");
		console.log(treeOf(await parsed(file, text), text).join("\n"));
	}
} else {
	const ours = bloodmoon(["--tree"], files);
	const count = summary("trees");
	for (const file of files) {
		const text = fs.readFileSync(file, "utf8").replace(/^﻿/, "").replace(/\r\n?/g, "\n");
		let theirs;
		try {
			theirs = treeOf(await parsed(file, text), text);
		} catch (error) {
			count.add(ours.get(file).startsWith("!! ") ? "refused by both" : "refused by Prettier only", file, error.message.split("\n")[0]);
			continue;
		}
		const mine = ours.get(file);
		if (mine.startsWith("!! ")) {
			count.add("refused by Bloodmoon only", file, mine.trim());
			continue;
		}
		const lines = sorted(mine.trimEnd().replace(/^( *)Key\.(\w+) Kind\./gm, "$1$2 ").split("\n"));
		const at = lines.findIndex((line, i) => line !== theirs[i]);
		if (at < 0 && lines.length === theirs.length) count.add("same", file);
		else {
			const from = at < 0 ? lines.length : at;
			const show = (list, mark) => list.slice(from, from + 3).map(l => `    ${mark} ${l.trim()}`).join("\n");
			count.add("different", file, `line ${from + 1}\n${show(theirs, "-")}\n${show(lines, "+")}`);
		}
	}
	count.print(process.argv.includes("-v"));
}
