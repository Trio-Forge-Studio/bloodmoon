// node golden/conformance.mjs [--save] [--no-build] [--refresh] [TEXT]
// Compiles every file of roblox-ts's own test suite with Bloodmoon and says how many come out as
// stock roblox-ts 3.0.0 has them. Exits with 1 when a file that `conformance.txt` counts as
// the same no longer is.
//   --save      write the numbers to `conformance.txt`
//   --no-build  use the `bloodmoon.exe` that is there
//   --refresh   compile the roblox-ts side again; it is otherwise done only when its input changed
//   TEXT        only the files whose path contains TEXT, with the first difference of each
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFile, execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const root = path.dirname(here);
const suite = path.join(root, "oracle/roblox-ts/tests");
const wantedDir = path.join(here, "conformance");
const board = path.join(here, "conformance.txt");
const exe = path.join(root, process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");

const args = process.argv.slice(2);
const flag = name => args.includes(name);
const only = args.find(a => !a.startsWith("--"));

if (!fs.existsSync(path.join(suite, "node_modules/@rbxts/roact"))) {
	execFileSync("node", [path.join(root, "oracle/setup.mjs")], { stdio: "inherit" });
}

const walk = dir =>
	fs.readdirSync(dir, { withFileTypes: true })
		.flatMap(e => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
		.sort();
const slashes = p => p.split(path.sep).join("/");
const sources = walk(path.join(suite, "src"))
	.map(f => slashes(path.relative(path.join(suite, "src"), f)))
	.filter(f => /\.tsx?$/.test(f) && !f.endsWith(".d.ts"));

// The roblox-ts side: `conformance/PATH.luau`, or `PATH.txt` with one `line:col: message` per
// refusal. `inputs.txt` says what they were made from.
const inputs = () => {
	const hash = crypto.createHash("sha256");
	for (const f of [...walk(path.join(suite, "src")), path.join(suite, "tsconfig.json"), path.join(suite, "default.project.json")]) {
		hash.update(slashes(path.relative(suite, f))).update(fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n"));
	}
	const version = dir => JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).version;
	const packages = fs.readdirSync(path.join(suite, "node_modules/@rbxts")).sort();
	return [
		`suite ${hash.digest("hex")}`,
		`roblox-ts ${version(path.join(root, "oracle/node_modules/roblox-ts"))}`,
		...packages.map(p => `@rbxts/${p} ${version(path.join(suite, "node_modules/@rbxts", p))}`),
		"",
	].join("\n");
};

/// What `src/CLI/test.ts` of roblox-ts does, keeping what each file gave.
const refresh = () => {
	const require = createRequire(import.meta.url);
	const out = path.join(root, "oracle/node_modules/roblox-ts/out");
	const load = name => require(path.join(out, name));
	const ts = createRequire(path.join(out, "x.js"))("typescript");
	const { DEFAULT_PROJECT_OPTIONS } = load("Shared/constants.js");
	const data = load("Project/functions/createProjectData.js").createProjectData(
		path.join(suite, "tsconfig.json"),
		{ ...DEFAULT_PROJECT_OPTIONS, allowCommentDirectives: true, optimizedLoops: true },
	);
	const program = load("Project/functions/createProjectProgram.js").createProjectProgram(data);
	const translator = load("Project/functions/createPathTranslator.js").createPathTranslator(program, data);
	const { compileFiles } = load("Project/functions/compileFiles.js");
	load("Project/functions/copyInclude.js").copyInclude(data);

	fs.rmSync(wantedDir, { recursive: true, force: true });
	for (const f of sources) {
		const file = program.getSourceFile(slashes(path.join(suite, "src", f)));
		const { diagnostics } = compileFiles(program.getProgram(), data, translator, [file]);
		const to = path.join(wantedDir, f.replace(/\.tsx?$/, ""));
		fs.mkdirSync(path.dirname(to), { recursive: true });
		if (diagnostics.length === 0) {
			fs.copyFileSync(translator.getOutputPath(file.fileName), `${to}.luau`);
			continue;
		}
		const lines = diagnostics.map(d => {
			const at = d.file ? ts.getLineAndCharacterOfPosition(d.file, d.start) : { line: -1, character: -1 };
			const text = ts.flattenDiagnosticMessageText(d.messageText, "\n").replace(/\x1b\[[0-9;]*m/g, "").split("\n")[0].replaceAll("\\", "/");
			const tag = typeof d.code === "number" ? `TS${d.code}: ` : "";
			return `${at.line + 1}:${at.character + 1}: ${tag}${text}`;
		});
		fs.writeFileSync(`${to}.txt`, `${lines.join("\n")}\n`);
	}
	fs.writeFileSync(path.join(wantedDir, "inputs.txt"), inputs());
};
const stamp = path.join(wantedDir, "inputs.txt");
if (flag("--refresh") || !fs.existsSync(stamp) || fs.readFileSync(stamp, "utf8") !== inputs()) {
	console.log("compiling the suite with roblox-ts..");
	refresh();
}

if (!flag("--no-build")) execFileSync("blood", ["build", "-o", exe], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

const run = f =>
	new Promise(done => {
		const options = { cwd: suite, encoding: "utf8", timeout: 60_000, maxBuffer: 1 << 26 };
		execFile(exe, [`src/${f}`], options, (error, stdout, stderr) => done({ error, stdout, stderr }));
	});

/// Problems are `path:line:col: error[ TScode]: message`. Anything else is a crash.
const problems = text =>
	text.split("\n").flatMap(l => {
		const m = l.trimEnd().match(/^(.*?):(\d+):(\d+): error(?: TS(\d+))?: (.*)$/);
		return m ? [{ path: m[1], line: +m[2], code: m[4], text: m[5] }] : [];
	});
const missing = p => /^Bloodmoon /.test(p.text);
/// The reason without what is particular to one file, so that equal gaps count together.
const reason = p => {
	if (missing(p)) return p.text.replace(/^Bloodmoon (does not support|cannot|can only) /, (_, how) => (how === "does not support" ? "" : `${how} `));
	return p.code ? `TS${p.code}: ${p.text.replace(/'[^']*'/g, "'…'")}` : p.text;
};

const judge = async f => {
	const base = path.join(wantedDir, f.replace(/\.tsx?$/, ""));
	const { error, stdout, stderr } = await run(f);
	const found = problems(stderr);
	const crashed = error && found.length === 0;
	const crash = error?.killed ? "takes over a minute" : `crash: ${stderr.trim().split("\n")[0] || `exit ${error?.code}`}`;
	if (fs.existsSync(`${base}.txt`)) {
		const wanted = fs.readFileSync(`${base}.txt`, "utf8");
		if (!error) return { f, is: "accepted", why: wanted.trim().split("\n")[0].replace(/^[-\d]+:[-\d]+: /, ""), detail: wanted };
		if (crashed) return { f, is: "refused", why: crash, detail: stderr };
		// The refusal must be roblox-ts's own: on its lines, of its kind, and not a missing feature.
		const said = wanted.trim().split("\n").map(l => l.match(/^(-?\d+):-?\d+: (?:TS(\d+): )?/));
		const odd = found.find(p => missing(p) || !said.some(m => +m[1] === p.line && m[2] === p.code));
		if (!odd) return { f, is: "same" };
		return { f, is: "refused", why: reason(odd), detail: `${stderr}roblox-ts says:\n${wanted}` };
	}
	if (error) return { f, is: "refused", why: crashed ? crash : reason(found[0]), detail: stderr };
	const wanted = fs.readFileSync(`${base}.luau`, "utf8").split("\n");
	const made = stdout.split("\n");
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

const picked = sources.filter(f => !only || f.includes(only));
const results = [];
{
	const queue = [...picked];
	const worker = async () => {
		for (let f = queue.shift(); f; f = queue.shift()) results.push(await judge(f));
	};
	await Promise.all(Array.from({ length: 4 }, worker));
	results.sort((a, b) => picked.indexOf(a.f) - picked.indexOf(b.f));
}

if (only) {
	for (const r of results) console.log(`${r.is.padEnd(9)}  ${r.f}${r.why ? `  ${r.why}` : ""}${r.detail ? `\n${r.detail.trimEnd()}\n` : ""}`);
	process.exit(0);
}

const of = is => results.filter(r => r.is === is);
const grouped = is => {
	const groups = new Map();
	for (const r of of(is)) groups.set(r.why, [...(groups.get(r.why) ?? []), r.f]);
	return [...groups].sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1));
};
const area = (name, dir) => {
	const all = results.filter(r => dir(r.f));
	return `${name.padEnd(12)} ${String(all.filter(r => r.is === "same").length).padStart(3)} of ${String(all.length).padStart(3)}`;
};
const text = [
	"roblox-ts's own test suite. `node golden/conformance.mjs --save` writes this file.",
	"",
	area("same", () => true),
	area("tests", f => f.startsWith("tests/")),
	area("diagnostics", f => f.startsWith("diagnostics/")),
	area("other", f => !/^(tests|diagnostics)\//.test(f)),
	"",
	`different output                    ${of("different").length}`,
	`refused, or for another reason      ${of("refused").length}`,
	`accepted, though it must be refused ${of("accepted").length}`,
	"",
	"What stops the refused files first",
	...grouped("refused").map(([why, files]) => `${String(files.length).padStart(4)}  ${why}`),
	"",
	"Files",
	...results.map(r => `${r.is.padEnd(9)}  ${r.f}${r.why ? `  ${r.why}` : ""}`),
	"",
].join("\n");
console.log(text.slice(0, text.indexOf("\nFiles\n")));

const before = fs.existsSync(board) ? fs.readFileSync(board, "utf8") : "";
const was = new Set([...before.matchAll(/^same +(\S+\.tsx?)$/gm)].map(m => m[1]));
const lost = results.filter(r => r.is !== "same" && was.has(r.f));
const won = of("same").filter(r => !was.has(r.f));
if (won.length) console.log(`New: ${won.map(r => r.f).join(", ")}`);
if (lost.length) {
	console.log(`\nLOST ${lost.length} that conformance.txt has as the same:`);
	for (const r of lost) console.log(`  ${r.f}: ${r.is}, ${r.why}`);
	process.exitCode = 1;
}
if (flag("--save")) fs.writeFileSync(board, text);
