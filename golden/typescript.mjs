// node golden/typescript.mjs [--save] [--exe=PATH] [--store=DIR] [NAME...]
// Compiles TypeScript's own tests with stock roblox-ts and with Bloodmoon, each file a program of
// its own, and counts where the two differ. With NAMEs, only the tests whose path has one of them,
// such as `conformance/types/keyof`, with everything that differs. Without one it takes about an
// hour the first time, and some minutes once what roblox-ts makes of them is known: that is kept,
// and so are the tests, in `oracle/typescript/`, which git ignores. Nothing of them goes in the
// repository but the fixtures made from them. All that differs is written to
// `oracle/typescript-differs.txt`, and with `--save` the counts to `golden/typescript.txt`. Run it
// by hand; no pull request needs it.
//
// Several checkouts of one machine can share DIR, by `--store` or by `TYPESCRIPT_TESTS` in the
// environment: only what none of them has asked roblox-ts yet takes long.
//
// A test is left out when it is made of several files, or has a directive or a `using` that
// roblox-ts has no use for. Its options are not followed: all are read as roblox-ts reads a
// project. `var` and `module` are written `let` and `namespace`, which would stop most of them.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { diagnose } from "../oracle/diagnose.mjs";

const TAG = "v5.9.3";
const here = import.meta.dirname;
const root = path.dirname(here);
const args = process.argv.slice(2);
const option = name => args.find(a => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const store = path.resolve(option("store") ?? process.env.TYPESCRIPT_TESTS ?? path.join(root, "oracle/typescript"));
const exe = option("exe") ?? path.join(root, process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");
const wanted = args.filter(a => !a.startsWith("--"));
const only = wanted.length > 0;
const pin = JSON.parse(fs.readFileSync(path.join(root, "oracle/package.json"), "utf8")).dependencies["roblox-ts"];
/// How many files one process reads.
const PART = 250;

// What roblox-ts makes of a list of tests, in a process of its own: its memory only grows.
if (option("theirs")) {
	const list = option("theirs");
	const files = JSON.parse(fs.readFileSync(list, "utf8"));
	const written = {};
	const said = diagnose(files, written);
	fs.writeFileSync(list, JSON.stringify(Object.fromEntries(Object.keys(files).map(f => [f, { said: said[f], luau: written[f] }]))));
	process.exit(0);
}

/// Fetches the tests, once.
const tests = path.join(store, "tests/cases");
const done = path.join(store, ".fetched");
if (!fs.existsSync(done) || fs.readFileSync(done, "utf8") !== TAG) {
	for (const old of [".git", "tests"]) fs.rmSync(path.join(store, old), { recursive: true, force: true });
	fs.mkdirSync(store, { recursive: true });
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

// What roblox-ts makes of them, by their text.
const kept = path.join(store, "theirs");
fs.mkdirSync(kept, { recursive: true });
for (const c of cases) c.at = path.join(kept, createHash("sha1").update(`${pin}\n${c.text}`).digest("hex"));
const fresh = cases.filter(c => !fs.existsSync(c.at));
for (let i = 0; i < fresh.length; i += PART) {
	const part = fresh.slice(i, i + PART);
	const list = path.join(root, "oracle/typescript-list.json");
	fs.writeFileSync(list, JSON.stringify(Object.fromEntries(part.map((c, n) => [`h${n}.ts`, c.text]))));
	const run = spawnSync(process.execPath, [import.meta.filename, `--theirs=${list}`], { stdio: ["ignore", "ignore", "inherit"] });
	if (run.status !== 0) throw new Error(`roblox-ts stopped among ${part[0].name} to ${part.at(-1).name}`);
	const made = JSON.parse(fs.readFileSync(list, "utf8"));
	part.forEach((c, n) => fs.writeFileSync(c.at, JSON.stringify(made[`h${n}.ts`])));
	console.error(`roblox-ts: ${i + part.length} of ${fresh.length}`);
}

// What Bloodmoon makes of them. A file that stops it takes the others of its batch with it, which is then halved.
const batch = path.join(root, "oracle/node_modules/.typescript");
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
	if (!only) console.error(`Bloodmoon: ${Math.min(i + PART, others.length)} of ${others.length}`);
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
const flat = text => text.replace(/\s+/g, " ").trim();
/// What is in `a` and not in `b`, one for one.
const minus = (a, b, like) => {
	const rest = [...b];
	return a.filter(x => {
		const at = rest.findIndex(y => like(x) === like(y));
		if (at >= 0) rest.splice(at, 1);
		return at < 0;
	});
};
const place = d => `${d.line}:${d.column} ${d.code}`;
const whole = d => `${place(d)} ${d.text}`;
const judge = c => {
	const theirs = JSON.parse(fs.readFileSync(c.at, "utf8"));
	const said = theirs.said.map(d => {
		const before = c.text.slice(0, d.start).split("\n");
		return { line: before.length, column: before.at(-1).length + 1, code: d.code, text: flat(d.text) };
	});
	if (c.stopped) return ["stopped", [`    ${c.stopped}`]];
	const [, how, rest] = /^(ok|refused)\n([^]*)$/.exec(c.ours);
	if (how === "ok") {
		if (said.length > 0) return ["accepted", said.map(d => `    they ${whole(d)}`)];
		if (rest.trimEnd() === (theirs.luau ?? "").replaceAll("\r\n", "\n").trimEnd()) return ["same", []];
		const [a, b] = [(theirs.luau ?? "").split("\n"), rest.split("\n")];
		const at = a.findIndex((l, i) => l !== b[i]);
		return ["luau", [...a.slice(at, at + 6).map(l => `    they ${l}`), ...b.slice(at, at + 6).map(l => `    we   ${l}`)]];
	}
	const mine = [];
	for (const line of rest.split("\n")) {
		const m = /^\d+\.ts:(\d+):(\d+): error (\S+): (.*)$/.exec(line);
		if (m) mine.push({ line: +m[1], column: +m[2], code: m[3], text: m[4] });
		else if (mine.length > 0) mine.at(-1).text += ` ${line}`;
	}
	for (const d of mine) d.text = flat(d.text);
	const kind = said.length === 0 ? "over" : minus(mine, said, place).length + minus(said, mine, place).length > 0 ? "place" : "text";
	const lines = [...minus(said, mine, whole).map(d => [d, "they"]), ...minus(mine, said, whole).map(d => [d, "we  "])].sort((x, y) => x[0].line - y[0].line);
	if (lines.length === 0) return ["same", []];
	const out = [];
	let shown = 0;
	for (const [d, who] of lines) {
		if (d.line !== shown) out.push(`  ${d.line}: ${(c.text.split("\n")[d.line - 1] ?? "").trim().slice(0, 200)}`);
		shown = d.line;
		out.push(`    ${who} ${whole(d)}`);
	}
	return [kind, out];
};
const groups = {};
const differs = Object.fromEntries(Object.keys(KINDS).map(k => [k, []]));
for (const c of cases) {
	const [kind, lines] = judge(c);
	const group = c.name.split("/").slice(0, c.name.startsWith("conformance") ? 2 : 1).join("/");
	groups[group] ??= {};
	for (const g of [groups[group], (groups.all ??= {})]) g[kind] = (g[kind] ?? 0) + 1;
	if (kind !== "same") differs[kind].push(`${c.name}\n${lines.join("\n")}\n`);
}
const listed = Object.keys(KINDS).filter(k => differs[k].length > 0).map(k => `== ${KINDS[k]}: ${differs[k].length}\n\n${differs[k].join("\n")}`).join("\n");
const { all = {}, ...parts } = groups;
const counts = Object.entries(KINDS).map(([k, name]) => `${String(all[k] ?? 0).padStart(6)}  ${name}`).join("\n");
if (only) console.log(listed);
else fs.writeFileSync(path.join(root, "oracle/typescript-differs.txt"), listed);
console.log(`${cases.length} tests, ${left} left out\n\n${counts}`);
if (args.includes("--save") && !only) {
	const row = cells => cells.map((x, i) => (i === 0 ? String(x).padEnd(36) : String(x || "").padStart(9))).join("").trimEnd();
	const table = [row(["", ...Object.keys(KINDS)]), ...Object.entries(parts).map(([g, n]) => row([g, ...Object.keys(KINDS).map(k => n[k])]))].join("\n");
	const worst = ["luau", "stopped"].filter(k => differs[k].length > 0).map(k => `\n${KINDS[k]}\n${differs[k].map(x => `  ${x.split("\n")[0]}`).join("\n")}\n`).join("");
	fs.writeFileSync(path.join(here, "typescript.txt"), `TypeScript's own tests (${TAG}), compiled by roblox-ts and by Bloodmoon. Written by golden/typescript.mjs --save.\n\n${cases.length} tests, ${left} left out\n\n${counts}\n\n${table}\n${worst}`);
}
