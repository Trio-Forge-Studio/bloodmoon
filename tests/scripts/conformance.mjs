// node tests/scripts/conformance.mjs [--save] [--keep] [--no-build] [--refresh] [--one-core] [TEXT]
// Compiles every file of roblox-ts's own test suite with Bloodmoon, as one program over the real
// @rbxts declarations, and says how many come out as stock roblox-ts has them.
// Exits with 1 when a file that `conformance.txt` counts as
// the same no longer is, but for those that `ours/conformance.txt` lists, which have to be what is kept for them. The cases are the `it(...)` of the tests, each compiled on its own, and
// the snippets are the programs inside roblox-ts's tests of its compiler.
// The suite is then built as a project too, with one core and with four, for which Bloodmoon splits it into groups:
// both have to give the same files, messages, order of messages and exit code.
//   --save      write the numbers to `conformance.txt`
//   --keep      write what Bloodmoon makes of the files in `ours/conformance.txt`, which are not stock's on purpose
//   --no-build  use the `bloodmoon.exe` that is there
//   --refresh   have the judge (`tests/reference/typescript/judge.mjs`) compile its side again; it is otherwise done only when its input changed
//   --one-core  leave out the builds as a project
//   TEXT        only the files and cases whose path contains TEXT, with the first difference of each
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { casesOf } from "./cases.mjs";
import { snippetsOf } from "./snippets.mjs";
import { ofProject, onSix, version as judgeVersion } from "../reference/typescript/judge.mjs";
import { suite as ownOf } from "./ours.mjs";

const here = path.join(import.meta.dirname, "../fixtures");
const root = path.join(here, "../..");
const suite = path.join(root, "tests/reference/roblox-ts/roblox-ts/tests");
const wantedDir = path.join(here, "conformance");
const board = path.join(here, "conformance.txt");
const exe = path.join(root, process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");

const args = process.argv.slice(2);
const flag = name => args.includes(name);
const only = args.find(a => !a.startsWith("--"));

// Quick when the version that is pinned is there already.
for (const one of ["roblox-ts", "typescript"]) execFileSync("node", [path.join(root, "tests/reference", one, "setup.mjs")], { stdio: "inherit" });

const caseDir = path.join(suite, "src/tests/cases");
const walk = dir =>
	fs.readdirSync(dir, { withFileTypes: true })
		.filter(e => path.join(dir, e.name) !== caseDir)
		.flatMap(e => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
		.sort();
const slashes = p => p.split(path.sep).join("/");
const sources = walk(path.join(suite, "src"))
	.map(f => slashes(path.relative(path.join(suite, "src"), f)))
	.filter(f => /\.tsx?$/.test(f) && !f.endsWith(".d.ts"));

const projects = ["common", "external", "shared"].flatMap(p => walk(path.join(suite, "projects", p)).filter(f => !/[\\/](out|node_modules)[\\/]/.test(f)));

// Each case becomes a module of the suite, `tests/cases/NAME.spec/LINE.ts`, and
// each snippet `tests/cases/compiler-NAME/NUMBER.tsx`.
const compiler = path.join(root, "tests/reference/roblox-ts/node_modules/roblox-ts/package.json");
const cases = [];
fs.rmSync(caseDir, { recursive: true, force: true });
for (const f of sources.filter(f => f.startsWith("tests/"))) {
	// A case is two folders further down than its file, and so are the modules that it imports.
	const text = fs.readFileSync(path.join(suite, "src", f), "utf8")
		.replace(/\r\n/g, "\n")
		.replace(/(\bfrom |\bimport |\bimport\(|\brequire\()"(\.\.?\/)/g, '$1"../../$2');
	const name = path.basename(f).replace(/\.tsx?$/, "");
	fs.mkdirSync(path.join(caseDir, name), { recursive: true });
	for (const c of casesOf(text, f, compiler)) {
		const to = `tests/cases/${name}/${c.line}${path.extname(f)}`;
		fs.writeFileSync(path.join(suite, "src", to), c.text);
		cases.push(to);
	}
}

const SNIPPETS = "tests/cases/compiler-";
for (const { name, number, text } of snippetsOf(path.join(suite, "compiler"), compiler)) {
	const to = `${SNIPPETS}${name}/${number}.tsx`;
	fs.mkdirSync(path.dirname(path.join(suite, "src", to)), { recursive: true });
	fs.writeFileSync(path.join(suite, "src", to), text);
	cases.push(to);
}

// The roblox-ts side: `conformance/PATH.luau`, or `PATH.txt` with one `line:col: message` per
// refusal. `conformance/cases/NAME.spec.luau` has the cases of a file, each under its line.
// `-- REFUSED` stands before the refusals of a case. `inputs.txt` says what they were made from, and has a digest of them
// too: the judge is asked again when either has changed, so that one edited by hand does not stay.
const heading = /^-- (CASE|REFUSED) (\d+)\n/m;
const digest = (base, files) => {
	const hash = crypto.createHash("sha256");
	// By their names with slashes, which is the same order on every system.
	const named = files.map(f => [slashes(path.relative(base, f)), f]).sort(([a], [b]) => (a < b ? -1 : 1));
	for (const [name, f] of named) hash.update(name).update(fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n"));
	return hash.digest("hex");
};
const inputs = () => {
	const read = [...walk(path.join(suite, "src")), ...projects, ...walk(path.join(suite, "compiler")), import.meta.filename, path.join(import.meta.dirname, "cases.mjs"), path.join(import.meta.dirname, "snippets.mjs"), path.join(suite, "tsconfig.json"), path.join(suite, "default.project.json")];
	const made = fs.existsSync(wantedDir) ? walk(wantedDir).filter(f => !["inputs.txt", ".list"].includes(path.relative(wantedDir, f))) : [];
	const version = dir => JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).version;
	const packages = fs.readdirSync(path.join(suite, "node_modules/@rbxts")).sort();
	return [
		`suite ${digest(suite, read)}`,
		`made ${digest(wantedDir, made)}`,
		`roblox-ts ${version(path.join(root, "tests/reference/roblox-ts/node_modules/roblox-ts"))}`,
		`judge ${judgeVersion}`,
		...packages.map(p => `@rbxts/${p} ${version(path.join(suite, "node_modules/@rbxts", p))}`),
		"",
	].join("\n");
};

/// What `tests/compiler/compile.test.ts` of roblox-ts does, keeping what each file gave. It runs with `tests/reference/typescript/stock.cjs`, and
/// what is wrong with the types is what 7.1.2 says.
const refresh = async () => {
	const require = createRequire(import.meta.url);
	const out = path.join(root, "tests/reference/roblox-ts/node_modules/roblox-ts/out");
	const load = name => require(path.join(out, name));
	const ts = createRequire(path.join(out, "x.js"))("typescript");
	// The suite imports from two projects that it refers to, which have to be built first.
	const { ProjectBuild } = load("Project/classes/ProjectBuild.js");
	const build = new ProjectBuild(path.join(suite, "tsconfig.json"), { allowCommentDirectives: true, optimizedLoops: true });
	const references = build.build(undefined, true);
	if (references.emitSkipped) throw new Error(ts.formatDiagnostics(references.diagnostics, ts.createCompilerHost({})));
	const { data } = build.graph.root;
	const program = load("Project/functions/createProjectProgram.js").createProjectProgram(data);
	const translator = load("Project/functions/createPathTranslator.js").createPathTranslator(program, data);
	const { compileFiles } = load("Project/functions/compileFiles.js");
	load("Project/functions/copyInclude.js").copyInclude(data);

	const shown = d => {
		const at = d.file ? ts.getLineAndCharacterOfPosition(d.file, d.start) : { line: -1, character: -1 };
		const text = ts.flattenDiagnosticMessageText(d.messageText, "\n").replace(/\x1b\[[0-9;]*m/g, "").split("\n")[0].replaceAll("\\", "/");
		const tag = typeof d.code === "number" ? `TS${d.code}: ` : "";
		return `${at.line + 1}:${at.character + 1}: ${tag}${text}\n`;
	};

	const file = f => program.getSourceFile(slashes(path.join(suite, "src", f)));
	const config = path.join(suite, "tsconfig.json");
	const typed = await ofProject(config);
	// TypeScript stops suggesting names after ten that are not there, in whatever file. Bloodmoon
	// is asked about each file on its own, and so are those.
	const guessed = Object.keys(typed).filter(f => typed[f].some(e => /^TS(2304|2552|2874|2879)$/.test(e.code)));
	if (guessed.length > 0) Object.assign(typed, await ofProject(config, { each: true, files: guessed.map(f => path.join(suite, f)) }));
	process.env.SEVEN = path.join(root, "tests/reference/roblox-ts/seven/suite.json");
	fs.mkdirSync(path.dirname(process.env.SEVEN), { recursive: true });
	fs.writeFileSync(process.env.SEVEN, JSON.stringify(Object.fromEntries([...sources, ...cases].map(f => [`tests/src/${f}`, typed[`src/${f}`] ?? []]))));

	fs.rmSync(wantedDir, { recursive: true, force: true });
	// All go together, which is much quicker. The first file that cannot be lowered ends a round:
	// those before it are right, and those after it go into the next one.
	const refusals = new Map();
	const right = [];
	let left = [...sources, ...cases].map(file);
	while (left.length > 0) {
		const { diagnostics } = compileFiles(program.getProgram(), data, translator, left);
		for (const d of diagnostics) {
			if (!left.includes(d.file)) throw new Error(`${d.file?.fileName}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
			refusals.set(d.file, (refusals.get(d.file) ?? "") + shown(d));
		}
		const first = left.findIndex(f => refusals.has(f));
		right.push(...left.slice(0, first < 0 ? left.length : first));
		left = first < 0 ? [] : left.slice(first).filter(f => !refusals.has(f));
	}
	const { diagnostics } = compileFiles(program.getProgram(), data, translator, right);
	if (diagnostics.length > 0) throw new Error(diagnostics.map(shown).join(""));
	const made = f => fs.readFileSync(translator.getOutputPath(file(f).fileName), "utf8");
	for (const f of sources) {
		const to = path.join(wantedDir, f.replace(/\.tsx?$/, ""));
		fs.mkdirSync(path.dirname(to), { recursive: true });
		const refusal = refusals.get(file(f));
		fs.writeFileSync(refusal ? `${to}.txt` : `${to}.luau`, refusal ?? made(f));
	}
	const together = new Map();
	for (const f of cases) {
		const { dir, name } = path.parse(f);
		const refusal = refusals.get(file(f));
		const part = refusal ? `-- REFUSED ${name}\n${refusal}` : `-- CASE ${name}\n${made(f)}`;
		together.set(dir, (together.get(dir) ?? "") + part);
	}
	fs.mkdirSync(path.join(wantedDir, "cases"));
	for (const [dir, text] of together) fs.writeFileSync(path.join(wantedDir, "cases", `${path.basename(dir)}.luau`), text);
	build.close();
	fs.writeFileSync(path.join(wantedDir, "inputs.txt"), inputs());
};
if (flag("--judging")) {
	await refresh();
	process.exit(0);
}
const stamp = path.join(wantedDir, "inputs.txt");
if (flag("--refresh") || !fs.existsSync(stamp) || fs.readFileSync(stamp, "utf8") !== inputs()) {
	console.log("compiling the suite with roblox-ts..");
	const done = onSix([import.meta.filename, "--judging"], { stdio: "inherit" });
	if (done.status !== 0) throw new Error("the judge stopped");
}

const wantedCases = new Map();
for (const f of walk(path.join(wantedDir, "cases"))) {
	const name = path.basename(f, ".luau");
	const parts = fs.readFileSync(f, "utf8").split(heading);
	const ext = path.extname(sources.find(s => path.parse(s).name === name) ?? "x.tsx");
	for (let i = 1; i < parts.length; i += 3) {
		wantedCases.set(`tests/cases/${name}/${parts[i + 1]}${ext}`, { refused: parts[i] === "REFUSED", text: parts[i + 2] });
	}
}

if (!flag("--no-build")) execFileSync("blood", ["build", "bloodmoon.main", "-o", exe], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

/// What Bloodmoon answers for each file, all of them being one program, by path. When it
/// crashes, halves of the list find the file that did it.
const answers = new Map();
const compile = list => {
	const listed = path.join(root, "tests/fixtures/conformance/.list");
	fs.writeFileSync(listed, list.map(f => `src/${f}\n`).join(""));
	const done = spawnSync(exe, ["--each", ".", listed], { cwd: suite, timeout: 120_000, maxBuffer: 1 << 28 });
	fs.rmSync(listed);
	const all = done.stdout;
	let at = 0;
	let next = 0;
	while (at < all.length) {
		const end = all.indexOf(10, at);
		const m = all.toString("utf8", at, end).match(/^@@ (\d+) (ok|no) (\d+)$/);
		if (!m || end < 0) break;
		const text = all.toString("utf8", end + 1, end + 1 + +m[3]);
		answers.set(list[+m[1]], { ok: m[2] === "ok", text });
		at = end + 2 + +m[3];
		next = +m[1] + 1;
	}
	if (done.status === 0) return;
	const left = list.slice(next);
	const said = done.stderr.toString("utf8").trim().split("\n")[0];
	if (done.status === 2) throw new Error(said);
	if (left.length === 1) {
		const crash = done.error ? "takes over two minutes" : `crash: ${said.replace(/ pc=\S+/, "") || `exit ${done.status}`}`;
		answers.set(left[0], { crash });
		return;
	}
	compile(left.slice(0, left.length >> 1));
	compile(left.slice(left.length >> 1));
};

/// Problems are `path:line:col: error CODE: message`, `CODE` being `TS1234`, `roblox-ts` or `bloodmoon`. Anything else is a crash.
const problems = text =>
	text.split("\n").flatMap(l => {
		const m = l.trimEnd().match(/^(.*?):(\d+):(\d+): error (?:TS(\d+)|roblox-ts|bloodmoon): (.*)$/);
		return m ? [{ path: m[1], line: +m[2], code: m[4], text: m[5] }] : [];
	});
const missing = p => /^Bloodmoon /.test(p.text);
/// The reason without what is particular to one file, so that equal gaps count together.
const reason = p => {
	if (missing(p)) return p.text.replace(/^Bloodmoon (does not support|cannot|can only) /, (_, how) => (how === "does not support" ? "" : `${how} `));
	return p.code === "2304" ? p.text : p.code ? `TS${p.code}: ${p.text.replace(/'[^']*'/g, "'…'")}` : p.text;
};

const wantedOf = f => {
	if (wantedCases.has(f)) return wantedCases.get(f);
	const base = path.join(wantedDir, f.replace(/\.tsx?$/, ""));
	const refused = fs.existsSync(`${base}.txt`);
	return { refused, text: fs.readFileSync(refused ? `${base}.txt` : `${base}.luau`, "utf8") };
};

/// What stays different and is not planned, and why. It is counted apart, not as wrong.
const ON_PURPOSE = [
	[/compiler-transformer-invalidSource\/[3-6]\.tsx$/, "not planned: it only compiles under `@ts-nocheck`, which roblox-ts and Bloodmoon refuse in a project"],
	[/^diagnostics\/noUnsupportedIteration\.[34]\.ts$/, "taken: `for...of` and `[...x]` go over an iterator, as iterators_loops.ts shows"],
];
const own = ownOf("conformance");
const judge = f => {
	const found = compare(f);
	if (own.all.has(f)) {
		if (found.is === "same") return { ...found, is: "not our own", why: "tests/fixtures/ours/conformance.txt lists it, and it is what roblox-ts makes of it: take it out" };
		if (found.is === "different" && own.own(f, answers.get(f).text)) return { ...found, is: "our own", why: own.all.get(f) };
		return found.is === "different" ? { ...found, why: `neither roblox-ts's nor what tests/fixtures/ours/conformance has, ${found.why}` } : found;
	}
	const why = found.is !== "same" && ON_PURPOSE.find(([p]) => p.test(f))?.[1];
	return why ? { ...found, is: "on purpose", why } : found;
};

const compare = f => {
	const right = wantedOf(f);
	const { ok, text, crash } = answers.get(f);
	if (crash) return { f, is: "refused", why: crash };
	const found = ok ? [] : problems(text);
	if (right.refused) {
		const wanted = right.text;
		if (ok) return { f, is: "accepted", why: wanted.trim().split("\n")[0].replace(/^[-\d]+:[-\d]+: /, ""), detail: wanted };
		// The refusal must be roblox-ts's own: on its lines, of its kind, and not a missing feature.
		const said = wanted.trim().split("\n").map(l => l.match(/^(-?\d+):-?\d+: (?:TS(\d+): )?/));
		const odd = found.find(p => missing(p) || !said.some(m => +m[1] === p.line && m[2] === p.code));
		if (!odd) return { f, is: "same" };
		return { f, is: "refused", why: reason(odd), detail: `${text}roblox-ts says:\n${wanted}` };
	}
	if (!ok) return { f, is: "refused", why: reason(found[0]), detail: text };
	const wanted = right.text.split("\n");
	const made = text.split("\n");
	const at = wanted.findIndex((l, i) => l !== made[i]);
	if (at < 0 && wanted.length === made.length) return { f, is: "same" };
	const line = at < 0 ? wanted.length : at;
	return {
		f,
		is: "different",
		why: `at line ${line + 1}`,
		detail: `line ${line + 1}\n  roblox-ts: ${wanted.slice(line, line + 3).join("\n             ")}\n  bloodmoon: ${made.slice(line, line + 3).join("\n             ")}\n`,
	};
};

const everything = [...sources, ...wantedCases.keys()];
compile(everything);
if (flag("--keep")) {
	own.keep(f => (answers.get(f)?.ok ? answers.get(f).text : undefined));
	own.wrong = ownOf("conformance").wrong;
}
const results = everything.filter(f => !only || f.includes(only)).map(judge);

if (only) {
	for (const r of results) console.log(`${r.is.padEnd(10)}  ${r.f}${r.why ? `  ${r.why}` : ""}${r.detail ? `\n${r.detail.trimEnd()}\n` : ""}`);
	process.exit(0);
}

const files = results.filter(r => !wantedCases.has(r.f));
const parts = results.filter(r => wantedCases.has(r.f));
const grouped = (list, is) => {
	const groups = new Map();
	for (const r of list) if (r.is === is) groups.set(r.why, (groups.get(r.why) ?? 0) + 1);
	const sorted = [...groups].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
	return sorted.map(([why, n]) => `${String(n).padStart(4)}  ${why}`);
};
const score = (name, list) => `${name.padEnd(12)} ${String(list.filter(r => r.is === "same").length).padStart(3)} of ${String(list.length).padStart(3)}`;
const count = (list, is) => String(list.filter(r => r.is === is).length).padStart(3);
const shown = r => `${r.is.padEnd(10)}  ${r.f.replace("tests/cases/", "")}${r.why ? `  ${r.why}` : ""}`;
const summary = [
	"roblox-ts's own test suite. `node tests/scripts/conformance.mjs --save` writes this file.",
	"",
	score("files", files),
	score("  tests", files.filter(r => r.f.startsWith("tests/"))),
	score("  refusals", files.filter(r => r.f.startsWith("diagnostics/"))),
	score("  other", files.filter(r => !/^(tests|diagnostics)\//.test(r.f))),
	score("cases", parts.filter(r => !r.f.startsWith(SNIPPETS))),
	score("snippets", parts.filter(r => r.f.startsWith(SNIPPETS))),
	"",
	"                                    files  cases and snippets",
	`different output                      ${count(files, "different")}    ${count(parts, "different")}`,
	`refused, or for another reason        ${count(files, "refused")}    ${count(parts, "refused")}`,
	`accepted, though it must be refused   ${count(files, "accepted")}    ${count(parts, "accepted")}`,
	`different on purpose                  ${count(files, "on purpose")}    ${count(parts, "on purpose")}`,
	`our own, shown right by a fixture     ${count(files, "our own")}    ${count(parts, "our own")}`,
	"",
	"What stops the refused files first",
	...grouped(files, "refused"),
	"",
	"What stops the refused cases and snippets first",
	...grouped(parts, "refused"),
	"",
	"Files",
	...files.map(shown),
	"",
	"Cases and snippets that are not the same",
	...parts.filter(r => r.is !== "same").map(shown),
	"",
].join("\n");
console.log(summary.slice(0, summary.indexOf("\nFiles\n")));

// The board lists every file, but only the cases that are not the same.
const before = fs.existsSync(board) ? fs.readFileSync(board, "utf8") : "";
const knownCases = before.includes("\nCases and snippets that are not the same\n");
const had = r => (wantedCases.has(r.f) ? knownCases : before.includes(` ${r.f}`));
const listed = new Set(before.split("\n").map(l => l.match(/^(on purpose|our own|\w+) +(\S+\.tsx?)/)).filter(m => m && m[1] !== "same").map(m => m[2]));
const was = r => had(r) && !listed.has(r.f.replace("tests/cases/", ""));
const lost = results.filter(r => !["same", "on purpose", "our own"].includes(r.is) && (was(r) || own.all.has(r.f)));
const won = results.filter(r => r.is === "same" && !was(r));
if (won.length) console.log(`New: ${won.length > 20 ? won.length : won.map(r => r.f).join(", ")}`);
if (lost.length) {
	console.log(`\nLOST ${lost.length} that conformance.txt has as the same, or that is our own:`);
	for (const r of lost) console.log(`  ${r.f}: ${r.is}, ${r.why}`);
	process.exitCode = 1;
}
for (const p of own.all.keys()) if (!everything.includes(p)) own.wrong.push(`tests/fixtures/ours/conformance.txt: there is no ${p}`);
if (own.wrong.length) {
	console.log(`\n${own.wrong.join("\n")}`);
	process.exitCode = 1;
}
if (flag("--save")) fs.writeFileSync(board, summary);

/// What a build of these files of the suite as a project gives with so many cores.
const built = (list, cores) => {
	const config = path.join(suite, "tsconfig.cores.json");
	const out = path.join(suite, "out");
	fs.writeFileSync(config, JSON.stringify({ extends: "./tsconfig.json", include: [], files: ["src/services.d.ts", ...list.map(f => `src/${f}`)] }));
	fs.rmSync(out, { recursive: true, force: true });
	const done = spawnSync(exe, ["--cores", String(cores), "--allowCommentDirectives", "-p", config], { cwd: suite, encoding: "utf8", timeout: 120_000, maxBuffer: 1 << 28 });
	fs.rmSync(config);
	const files = new Map((fs.existsSync(out) ? walk(out) : []).map(f => [slashes(path.relative(out, f)), fs.readFileSync(f, "latin1")]));
	return { end: done.error?.code ?? done.signal ?? `exit code ${done.status}`, said: `${done.stdout}\n${done.stderr}`.replace(/\b\d+(\.\d+)? ?m?s\b/g, "<time>").split("\n"), files };
};
if (!flag("--one-core")) {
	// A type error keeps roblox-ts's own refusals back, and either keeps the files back. The test of project
	// references would need those projects built first.
	const typed = everything.filter(f => !f.includes("projectReferences") && (answers.get(f).ok || (answers.get(f).text && problems(answers.get(f).text).every(p => !p.code))));
	const parts = { "all files": everything, "those without type errors": typed, "those that compile": typed.filter(f => answers.get(f).ok) };
	for (const [name, list] of Object.entries(parts)) {
		const [one, four] = [1, 4].map(cores => built(list, cores));
		const found = [];
		if (name === "those that compile" && one.files.size === 0) found.push(`nothing is written, so nothing was compared: ${one.said.find(l => l)}`);
		if (one.end !== four.end) found.push(`${one.end}, with 4 cores ${four.end}: ${four.said.filter(l => l).at(-1)}`);
		const n = one.said.findIndex((l, i) => l !== four.said[i]);
		if (n >= 0 || one.said.length !== four.said.length) found.push(`message ${n + 1}: ${one.said[n]}\n    with 4 cores: ${four.said[n < 0 ? one.said.length : n]}`);
		for (const f of new Set([...one.files.keys(), ...four.files.keys()])) if (one.files.get(f) !== four.files.get(f)) found.push(f);
		console.log(`As a project, ${name}: ${one.end}, ${one.said.length} lines of messages, ${one.files.size} files${found.length ? "" : ", the same with 4 cores"}`);
		if (!found.length) continue;
		console.log(`OTHER WITH 4 CORES, ${found.length} differences\n${found.slice(0, 10).map(l => `  ${l}`).join("\n")}`);
		process.exitCode = 1;
	}
}
