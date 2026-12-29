// node tests/scripts/typescript.mjs [--save] [--exe=PATH] [--store=DIR] [NAME...]
// node tests/scripts/typescript.mjs --check [--keep=FILE] [--against=FILE] [--exe=PATH] [--store=DIR]
// Compiles TypeScript's own tests with stock roblox-ts and with Bloodmoon, each file a program of
// its own, and counts where the two differ. With NAMEs, only the tests whose path has one of them,
// such as `conformance/types/keyof`, with everything that differs. Without one it takes about an
// hour the first time, and some minutes once what roblox-ts makes of them is known: that is kept,
// and so are the tests, in `tests/reference/roblox-ts/typescript/`, which git ignores. Nothing of them goes in the
// repository but the fixtures made from them. All that differs is written to
// `tests/reference/roblox-ts/typescript-differs.txt`, and with `--save` the counts to `tests/fixtures/typescript.txt`.
//
// `--check` is for the merge queue, and takes about a minute. It does not ask roblox-ts: it goes by
// `tests/fixtures/typescript-theirs.txt`, which has a digest of each of its answers and which `--save` writes.
// `--keep` writes how each test comes out, and `--against` compares with such a file from before,
// says which tests got worse or better, and exits with 1 when one got worse. To see why one did, give
// its name to this script without `--check`. A test may get worse when `tests/fixtures/typescript-known.txt` says why.
//
// Several checkouts of one machine can share DIR, by `--store` or by `TYPESCRIPT_TESTS` in the
// environment: only what none of them has asked roblox-ts yet takes long. DIR is new, empty or such a
// store already; the script stops at any other. An empty value counts as none.
//
// A test is left out when it is made of several files, or has a directive or a `using` that
// roblox-ts has no use for. Its options are not followed: all are read as roblox-ts reads a
// project. `var` and `module` are written `let` and `namespace`, which would stop most of them.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { answers, errors, version } from "../reference/typescript/judge.mjs";
import { reasons } from "./ours.mjs";
import { asStock, isName } from "./stock-words.mjs";

const TAG = "v5.9.3";
const here = path.join(import.meta.dirname, "../fixtures");
const root = path.join(here, "../..");
const args = process.argv.slice(2);
const option = name => args.find(a => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const store = path.resolve(option("store") || process.env.TYPESCRIPT_TESTS || path.join(root, "tests/reference/roblox-ts/typescript"));
const exe = option("exe") ?? path.join(root, process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");
const wanted = args.filter(a => !a.startsWith("--"));
const only = wanted.length > 0;
const checking = args.includes("--check");
if (checking && (only || args.includes("--save"))) throw new Error("--check takes all tests, and saves nothing");
if (!checking && (option("keep") || option("against"))) throw new Error("--keep and --against need --check");
const pin = JSON.parse(fs.readFileSync(path.join(root, "tests/reference/roblox-ts/package.json"), "utf8")).dependencies["roblox-ts"];
/// How many files one process reads.
const PART = 250;

// Fetching deletes in the store, so it must not be a directory of something else. Its own has `.fetched`,
// from before anything is put there.
const tests = path.join(store, "tests/cases");
const done = path.join(store, ".fetched");
const stop = why => {
	console.error(`${store} cannot keep TypeScript's tests: ${why}`);
	process.exit(1);
};
if (fs.existsSync(store)) {
	if (!fs.statSync(store).isDirectory()) stop("it is not a directory");
	if (fs.realpathSync(store) === fs.realpathSync(root)) stop("it is the root of this repository");
	if (!fs.existsSync(done) && fs.readdirSync(store).length > 0) stop("it holds something else; name a new or an empty directory");
}

/// Fetches the tests, once.
if (!fs.existsSync(done) || fs.readFileSync(done, "utf8") !== TAG) {
	fs.mkdirSync(store, { recursive: true });
	fs.writeFileSync(done, "");
	for (const old of [".git", "tests"]) fs.rmSync(path.join(store, old), { recursive: true, force: true });
	const git = (...a) => execFileSync("git", ["-c", "core.autocrlf=false", "-c", "core.longpaths=true", ...a], { cwd: store, stdio: ["ignore", "ignore", "inherit"] });
	git("init", "--quiet");
	git("sparse-checkout", "set", "tests/cases/compiler", "tests/cases/conformance");
	git("fetch", "--quiet", "--depth", "1", "--filter=blob:none", "https://github.com/microsoft/TypeScript.git", `refs/tags/${TAG}`);
	git("checkout", "--quiet", "FETCH_HEAD");
	fs.writeFileSync(done, TAG);
}

const LEFT_OUT = /@filename:|<reference|\b(?:await )?using \w+ =|@ts-|@allowJs|@checkJs/i;
const names = fs.readdirSync(tests, { recursive: true }).map(f => f.replaceAll("\\", "/")).filter(f => /(?<!\.d)\.ts$/.test(f) && (!only || wanted.some(w => f.includes(w)))).sort();
const cases = [];
let left = 0;
for (const name of names) {
	const text = fs.readFileSync(path.join(tests, name), "utf8").replace(/^﻿/, "").replaceAll("\r\n", "\n");
	if (LEFT_OUT.test(text) || text.length > 12000) {
		left++;
		continue;
	}
	cases.push({ name, text: `export {}; ${text.replace(/\bvar\b/g, "let").replace(/\bmodule(?= [A-Za-z_$])/g, "namespace")}\n` });
}

const flat = text => text.replace(/\s+/g, " ").trim();
const place = d => `${d.line}:${d.column} ${d.code}`;
const whole = d => `${place(d)} ${d.text}`;
const digest = text => createHash("sha1").update(text).digest("hex").slice(0, 12);
/// An answer in one line: what was written, or where it was refused and how. Two are the same when their lines are. That the name of
/// a variable is none for Luau does not count: `names` is a program that is only refused for that.
const taken = luau => `ok ${digest(luau.replaceAll("\r\n", "\n").trimEnd())}`;
const refused = said => {
	const others = said.filter(d => !isName(d.text));
	if (said.length > 0 && others.length === 0) return "names";
	return `refused ${digest(others.map(place).sort().join("\n"))} ${digest(others.map(whole).sort().join("\n"))}`;
};

// What roblox-ts makes of them, by their text.
const kept = path.join(store, "theirs");
fs.mkdirSync(kept, { recursive: true });
for (const c of cases) c.at = path.join(kept, createHash("sha1").update(`${version}\n${c.text}`).digest("hex"));
const digests = path.join(here, "typescript-theirs.txt");
const TITLE = `What TypeScript 7.1.2 and roblox-ts ${pin} make of TypeScript's own tests (${TAG}), by the judge ${version}: a digest of each test and of the answer. Written by tests/scripts/typescript.mjs --save.`;
if (checking) {
	const [title, , ...lines] = fs.readFileSync(digests, "utf8").trimEnd().split(/\r?\n/);
	const known = new Map(lines.map(l => [l.slice(0, 12), l.slice(13)]));
	for (const c of cases) c.theirs = known.get(digest(c.text));
	const unknown = cases.filter(c => !c.theirs);
	if (title !== TITLE || unknown.length > 0) throw new Error(`${path.relative(root, digests)} is of another version, or does not have ${unknown.length} of the ${cases.length} tests: write it again with --save`);
}
// 7.1.2 is asked for the errors, several at once, and then stock roblox-ts for those it takes: that one has a single folder.
const fresh = checking ? [] : cases.filter(c => !fs.existsSync(c.at));
const JOBS = 4;
for (let i = 0; i < fresh.length; i += PART * JOBS) {
	const part = fresh.slice(i, i + PART * JOBS);
	const texts = list => Object.fromEntries(list.map(c => [`h${part.indexOf(c)}.ts`, c.text]));
	const parts = Array.from({ length: JOBS }, (_, n) => part.slice(n * PART, (n + 1) * PART)).filter(p => p.length > 0);
	const said = Object.assign({}, ...(await Promise.all(parts.map((p, n) => errors(texts(p), { each: true, at: `tests-${process.pid}-${n}` })))));
	const written = {};
	for (const p of parts) {
		const taken = p.filter(c => said[`h${part.indexOf(c)}.ts`].length === 0);
		if (taken.length === 0) continue;
		const stock = answers(texts(taken), said, { written: true });
		Object.assign(said, stock.said);
		Object.assign(written, stock.written);
	}
	part.forEach((c, n) => fs.writeFileSync(c.at, JSON.stringify({ said: said[`h${n}.ts`], luau: written[`h${n}.ts`] })));
	console.error(`the judge: ${i + part.length} of ${fresh.length}`);
}

// What Bloodmoon makes of them. A file that stops it takes the others of its batch with it, which is then halved.
const batch = path.join(root, "tests/reference/roblox-ts/node_modules/.typescript");
const compile = list => {
	fs.rmSync(batch, { recursive: true, force: true });
	fs.mkdirSync(batch, { recursive: true });
	list.forEach((c, n) => fs.writeFileSync(path.join(batch, `${n}.ts`), c.text));
	const run = spawnSync(exe, ["--batch", batch], { encoding: "utf8", timeout: 20000 + 100 * list.length });
	const lost = [];
	list.forEach((c, n) => {
		const out = path.join(batch, `${n}.out`);
		if (fs.existsSync(out) && fs.statSync(out).size > 0) c.ours = fs.readFileSync(out, "utf8");
		else lost.push(c);
	});
	if (lost.length === 0) return;
	if (list.length === 1) {
		lost[0].stopped = run.error ? "too slow" : run.stderr.split("\n")[0] || `exit ${run.status}`;
		return;
	}
	const half = Math.ceil(lost.length / 2);
	compile(lost.slice(0, half));
	if (lost.length > 1) compile(lost.slice(half));
};
// The files of a batch share one checker, and with it what one of them adds to the global names.
const global = cases.filter(c => /^\s*(export\s+)?declare\s+global\b/m.test(c.text));
for (const c of global) compile([c]);
const others = cases.filter(c => !global.includes(c));
for (let i = 0; i < others.length; i += PART) {
	compile(others.slice(i, i + PART));
	if (!only && !checking) console.error(`Bloodmoon: ${Math.min(i + PART, others.length)} of ${others.length}`);
}
fs.rmSync(batch, { recursive: true, force: true });

const KINDS = {
	same: "same",
	luau: "different Luau",
	stopped: "crash or too slow",
	over: "we refuse and roblox-ts takes",
	accepted: "we take and roblox-ts refuses",
	place: "both refuse, for another reason or at another place",
	text: "both refuse, in other words",
};
/// What is in `a` and not in `b`, one for one.
const minus = (a, b, like) => {
	const rest = [...b];
	return a.filter(x => {
		const at = rest.findIndex(y => like(x) === like(y));
		if (at >= 0) rest.splice(at, 1);
		return at < 0;
	});
};
/// What roblox-ts said, or wrote.
const theirsOf = c => {
	const { said, luau } = JSON.parse(fs.readFileSync(c.at, "utf8"));
	const list = said.map(d => {
		const before = c.text.slice(0, d.start).split("\n");
		return { line: before.length, column: before.at(-1).length + 1, code: d.code, text: flat(d.text) };
	});
	return { said: list, luau: luau ?? "" };
};
/// What Bloodmoon said, or wrote.
const oursOf = c => {
	const [, how, rest] = /^(ok|refused)\n([^]*)$/.exec(c.ours);
	if (how === "ok") return { luau: rest };
	const mine = [];
	for (const line of rest.split("\n")) {
		const m = /^\d+\.ts:(\d+):(\d+): error (\S+): (.*)$/.exec(line);
		if (m) mine.push({ line: +m[1], column: +m[2], code: m[3], text: m[4] });
		else if (mine.length > 0) mine.at(-1).text += ` ${line}`;
	}
	for (const d of mine) d.text = flat(asStock(d.text));
	return { said: mine };
};
const kindOf = (ours, theirs) => {
	if (ours === theirs || (theirs === "names" && ours.startsWith("ok "))) return "same";
	const [[how, where], [theirHow, theirWhere]] = [ours.split(" "), theirs.split(" ")];
	if (how === "names" && theirHow === "refused") return "place";
	if (how !== theirHow) return how === "ok" ? "accepted" : "over";
	return how === "ok" ? "luau" : where === theirWhere ? "text" : "place";
};
const judge = c => {
	if (c.stopped) return ["stopped", [`    ${c.stopped}`]];
	const ours = oursOf(c);
	const line = ours.said ? refused(ours.said) : taken(ours.luau);
	// Only what we say is at hand then, and only what got worse is shown.
	if (checking) return [kindOf(line, c.theirs), (ours.said ?? []).map(d => `    we   ${whole(d)}`)];
	const { said, luau } = theirsOf(c);
	const kind = kindOf(line, c.theirs);
	if (kind === "same") return ["same", []];
	if (kind === "accepted") return ["accepted", said.map(d => `    they ${whole(d)}`)];
	if (kind === "luau") {
		const [a, b] = [luau.split("\n"), ours.luau.split("\n")];
		const at = a.findIndex((l, i) => l !== b[i]);
		return ["luau", [...a.slice(at, at + 6).map(l => `    they ${l}`), ...b.slice(at, at + 6).map(l => `    we   ${l}`)]];
	}
	const mine = ours.said;
	const lines = [...minus(said, mine, whole).map(d => [d, "they"]), ...minus(mine, said, whole).map(d => [d, "we  "])].sort((x, y) => x[0].line - y[0].line);
	const out = [];
	let shown = 0;
	for (const [d, who] of lines) {
		if (d.line !== shown) out.push(`  ${d.line}: ${(c.text.split("\n")[d.line - 1] ?? "").trim().slice(0, 200)}`);
		shown = d.line;
		out.push(`    ${who} ${whole(d)}`);
	}
	return [kind, out];
};
if (!checking)
	for (const c of cases) {
		const { said, luau } = theirsOf(c);
		c.theirs = said.length > 0 ? refused(said) : taken(luau);
	}
/// From good to bad. Luau that may be wrong is worse than a program that is refused, and nothing is worse than a crash.
const ORDER = ["same", "text", "place", "over", "accepted", "luau", "stopped"];
const now = {};
const groups = {};
const differs = Object.fromEntries(Object.keys(KINDS).map(k => [k, []]));
for (const c of cases) {
	const [kind, lines] = judge(c);
	now[c.name] = kind;
	if (checking) c.lines = lines;
	const group = c.name.split("/").slice(0, c.name.startsWith("conformance") ? 2 : 1).join("/");
	groups[group] ??= {};
	for (const g of [groups[group], (groups.all ??= {})]) g[kind] = (g[kind] ?? 0) + 1;
	if (kind !== "same") differs[kind].push(`${c.name}\n${lines.join("\n")}\n`);
}
const listed = Object.keys(KINDS).filter(k => differs[k].length > 0).map(k => `== ${KINDS[k]}: ${differs[k].length}\n\n${differs[k].join("\n")}`).join("\n");
const { all = {}, ...parts } = groups;
const counts = Object.entries(KINDS).map(([k, name]) => `${String(all[k] ?? 0).padStart(6)}  ${name}`).join("\n");
if (only) console.log(listed);
else if (!checking) fs.writeFileSync(path.join(root, "tests/reference/roblox-ts/typescript-differs.txt"), listed);
console.log(`${cases.length} tests, ${left} left out\n\n${counts}`);
if (args.includes("--save") && !only) {
	const row = cells => cells.map((x, i) => (i === 0 ? String(x).padEnd(36) : String(x || "").padStart(9))).join("").trimEnd();
	const table = [row(["", ...Object.keys(KINDS)]), ...Object.entries(parts).map(([g, n]) => row([g, ...Object.keys(KINDS).map(k => n[k])]))].join("\n");
	const worst = ["luau", "stopped"].filter(k => differs[k].length > 0).map(k => `\n${KINDS[k]}\n${differs[k].map(x => `  ${x.split("\n")[0]}`).join("\n")}\n`).join("");
	fs.writeFileSync(digests, `${TITLE}\n\n${[...new Set(cases.map(c => `${digest(c.text)} ${c.theirs}`))].join("\n")}\n`);
	fs.writeFileSync(path.join(here, "typescript.txt"), `TypeScript's own tests (${TAG}), compiled by roblox-ts and by Bloodmoon. Written by tests/scripts/typescript.mjs --save.\n\n${cases.length} tests, ${left} left out\n\n${counts}\n\n${table}\n${worst}`);
}
if (option("keep")) fs.writeFileSync(option("keep"), JSON.stringify(now));
if (checking) {
	const rank = kind => ORDER.indexOf(kind);
	const wrong = [];
	// The tests that may be worse than they were, by name.
	const known = new Map();
	for (const line of fs.readFileSync(path.join(here, "typescript-known.txt"), "utf8").split(/\r?\n/)) {
		if (line.trim() === "" || line.startsWith("#")) continue;
		const [, name, was, is, why] = /^(\S+) +(\w+) -> (\w+) +(\S+)/.exec(line) ?? [];
		if (!name || rank(was) < 0 || rank(is) <= rank(was)) wrong.push(`${line}\n    is not NAME  WAS -> IS  WHY, with IS worse than WAS`);
		else if (is === "luau" && !reasons().has(why.replace(/:$/, ""))) wrong.push(`${line}\n    different Luau needs a reason that begins with a fixture of tests/fixtures/ours.txt: \`NAME.ts: WHY\``);
		else if (rank(is) > rank("luau")) wrong.push(`${line}\n    a crash has no excuse`);
		else if (!now[name]) wrong.push(`${line}\n    there is no such test`);
		else if (known.has(name)) wrong.push(`${line}\n    has a line already`);
		else if (rank(now[name]) <= rank(was)) wrong.push(`${line}\n    is ${now[name]} again: take the line out`);
		else known.set(name, rank(is));
	}
	const before = option("against") ? JSON.parse(fs.readFileSync(option("against"), "utf8")) : {};
	const moved = cases.filter(c => before[c.name] && before[c.name] !== now[c.name]);
	const better = moved.filter(c => rank(now[c.name]) < rank(before[c.name]));
	const [excused, worse] = [true, false].map(so => moved.filter(c => !better.includes(c) && rank(now[c.name]) <= (known.get(c.name) ?? -1) === so));
	console.log("");
	for (const [list, word] of [[better, "BETTER"], [excused, "KNOWN"], [worse, "WORSE"]])
		for (const c of list) {
			console.log(`${word} ${c.name}  ${before[c.name]} -> ${now[c.name]}`);
			if (list === worse) for (const l of c.lines.slice(0, 5)) console.log(l);
		}
	if (option("against")) console.log(`${worse.length} worse, ${excused.length} worse and known, ${better.length} better`);
	if (wrong.length > 0) console.log(`\ntests/fixtures/typescript-known.txt:\n${wrong.join("\n")}`);
	if (worse.length > 0) console.log("What roblox-ts says of one: node tests/scripts/typescript.mjs NAME");
	if (worse.length + wrong.length > 0) process.exitCode = 1;
}
