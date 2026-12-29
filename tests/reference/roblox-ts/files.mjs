// node tests/reference/roblox-ts/files.mjs [-v] [PROJECT...]
//
// Compares the files of a project's program, in order, with those of TypeScript: what
// `program.getSourceFiles()` has and `tsc --listFiles` prints. What several files declare together is put
// together in that order, and types are made in it, so a file in another place can mean another overload or
// other unions, and mostly nothing shows it. A PROJECT is a folder or a `tsconfig.json`. Without one it
// takes the projects of tests/fixtures/projects, each as it is and with each of its cases.
//
// Nothing of a project runs and nothing is written into it. One that refers to other projects has to
// be built: TypeScript reads their declarations. Those of tests/fixtures/projects are built here, by roblox-ts.
// TypeScript is 6.0.3 here (`tests/reference/typescript/stock.cjs`). Those of tests/fixtures/projects with `typesVersions` in a package are asked of 7.1.2,
// which decides where the types come from.
//
// The exit code is 1 when the files that both have are in another order, when Bloodmoon has one that TypeScript
// has not, or when it lacks one for no known reason. These are known, and `-v` lists them:
//   copy    a second copy of one version of a package, in place of which TypeScript takes the first as well
//   cased   a file whose name is that of another but for the case of its letters, on Linux: an error
//   script  JavaScript, with `allowJs`, and `.mts` and `.cts`: roblox-ts refuses them on Windows, and Bloodmoon does everywhere.
//           It does not read `.d.mts` and `.d.cts` either
//   broken  JSON that is none, behind a package that nobody imports: TypeScript keeps it, and Bloodmoon leaves it out
// It runs ../../../bloodmoon.exe, or $BLOODMOON.
import "../typescript/on-six.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { translated } from "../typescript/settings.mjs";
import { casesOf, hasVersions, lay, projects } from "../../scripts/laid.mjs";

const here = import.meta.dirname;
const exe = path.resolve(process.env.BLOODMOON ?? path.join(here, "../../../bloodmoon.exe"));
const args = process.argv.slice(2);
const verbose = args.includes("-v");
const asked = args.filter(a => a !== "-v");

const require = createRequire(path.join(here, "node_modules/roblox-ts/package.json"));
const ts = require("typescript");
const five = createRequire(path.join(here, "../typescript/setup.mjs"))("typescript-5");
const { ProjectGraph } = require("./out/Project/classes/ProjectGraph.js");
const { ProjectBuild } = require("./out/Project/classes/ProjectBuild.js");

const slashes = p => p.replaceAll("\\", "/");
/** What one thrown thing says, on one line. */
const reason = e => (e?.message || e?.diagnostics?.map(d => ts.flattenDiagnosticMessageText(d.messageText, " ")).join(" ") || String(e)).split("\n")[0];

// The declarations of the library are the same for every project of tests/fixtures/projects.
const parsed = asked.length === 0 ? new Map() : undefined;

/** The files of the program roblox-ts makes of the project file `config`, and whether names may differ in case. */
function theirs(config) {
	const { fileNames, options, projectReferences } = new ProjectGraph(config, {}).root.config;
	const host = ts.createIncrementalCompilerHost(options);
	const getSourceFile = host.getSourceFile;
	host.getSourceFile = (name, version, ...rest) => {
		if (!parsed || (!name.includes("/@rbxts/types/") && !name.includes("/@rbxts/compiler-types/"))) return getSourceFile(name, version, ...rest);
		const key = `${name}\n${typeof version === "object" ? JSON.stringify([version.languageVersion, version.impliedNodeFormat, version.jsDocParsingMode]) : version}`;
		if (!parsed.has(key)) parsed.set(key, getSourceFile(name, version, ...rest));
		return parsed.get(key);
	};
	const program = ts.createProgram({ rootNames: fileNames, options, host, projectReferences });
	return { want: program.getSourceFiles(), mayDiffer: options.forceConsistentCasingInFileNames === false };
}

/** The same of TypeScript 7.1.2. */
function sevenths(config) {
	const seven = path.join(here, "../typescript/node_modules/typescript-7/bin/tsc");
	if (!fs.existsSync(seven)) throw new Error("run `node tests/reference/typescript/setup.mjs` first");
	const told = path.join(path.dirname(config), "tsconfig.oracle-7.json");
	const { references } = ts.readConfigFile(config, ts.sys.readFile).config;
	fs.writeFileSync(told, JSON.stringify({ ...JSON.parse(translated(five, config).json), references }));
	const run = spawnSync(process.execPath, [seven, "-p", told, "--listFilesOnly"], { encoding: "utf8", maxBuffer: 1 << 28 });
	fs.rmSync(told);
	if (run.error) throw run.error;
	const files = run.stdout.split(/\r?\n/).filter(line => path.isAbsolute(line)).map(slashes);
	if (files.length === 0) throw new Error(`TypeScript 7.1.2 lists no files of ${config}: ${run.stdout}${run.stderr}`);
	return { want: files.map(fileName => ({ fileName, text: fs.readFileSync(fileName, "utf8") })), mayDiffer: false };
}

/** Bloodmoon's: the files of its program in order. */
function ours(config) {
	const run = spawnSync(exe, ["--files", config], { encoding: "utf8", maxBuffer: 1 << 28 });
	if (run.error) throw run.error;
	if (run.status !== 0) return { error: (run.stderr || run.stdout || `exit ${run.status}`).trim().split("\n")[0] };
	return { files: run.stdout.split("\n").filter(line => line !== "") };
}

/** Whether `text` is JSON. */
function isJson(text) {
	try {
		JSON.parse(text);
		return true;
	} catch {
		return false;
	}
}

/** What differs, a line each, and what is only told with `-v`. */
function compare(config, base, isSevenths = false) {
	let want;
	let mayDiffer;
	try {
		({ want, mayDiffer } = isSevenths ? sevenths(config) : theirs(config));
	} catch (e) {
		if (isSevenths) throw e;
		return { refused: reason(e) };
	}
	const have = ours(config);
	if (have.error) return { failed: have.error };
	// Without a file of its own a program has not even its packages, and nothing is compiled.
	if (want.length === 0) return { count: 0, wrong: [], known: [] };
	const short = f => (f.startsWith(`${base}/`) ? f.slice(base.length + 1) : f);
	const mine = new Set(have.files);
	// Which copy of a package gives its name to both does not matter, only where it comes.
	for (const { fileName, redirectInfo } of want) {
		const first = redirectInfo?.redirectTarget.fileName;
		if (first === undefined || mine.has(first) || !mine.has(fileName)) continue;
		have.files[have.files.indexOf(fileName)] = first;
		mine.delete(fileName);
		mine.add(first);
	}
	const names = new Set(want.map(f => f.fileName));
	const cased = new Set(have.files.map(f => f.toLowerCase()));
	const wrong = [];
	const known = [];
	for (const f of want) {
		if (mine.has(f.fileName)) continue;
		if (f.redirectInfo) known.push(`copy    ${short(f.fileName)}`);
		else if (!mayDiffer && cased.has(f.fileName.toLowerCase())) known.push(`cased   ${short(f.fileName)}`);
		else if (/\.([cm]?jsx?|[cm]ts)$/.test(f.fileName)) known.push(`script  ${short(f.fileName)}`);
		else if (f.fileName.includes("/node_modules/") && f.fileName.endsWith(".json") && !isJson(f.text)) known.push(`broken  ${short(f.fileName)}`);
		else wrong.push(`only TypeScript has ${short(f.fileName)}`);
	}
	for (const f of have.files) if (!names.has(f)) wrong.push(`only Bloodmoon has ${short(f)}`);
	const both = want.map(f => f.fileName).filter(f => mine.has(f));
	const own = have.files.filter(f => names.has(f));
	const i = both.findIndex((f, k) => f !== own[k]);
	if (i >= 0) {
		wrong.push(`${both.filter((f, k) => f !== own[k]).length} of ${both.length} files are in another place, the first after ${i === 0 ? "none" : short(both[i - 1])}:`);
		wrong.push(`  TypeScript has ${short(both[i])}`, `  Bloodmoon has  ${short(own[i])}`);
	}
	return { count: both.length, wrong, known };
}

let same = 0;
let differs = 0;
let files = 0;
const refused = [];
const tell = (title, result) => {
	if (result.refused !== undefined || result.failed !== undefined) {
		refused.push(`${title}: ${result.refused !== undefined ? `roblox-ts refuses it: ${result.refused}` : `Bloodmoon refuses it: ${result.failed}`}`);
		return;
	}
	files += result.count;
	if (result.wrong.length > 0) differs++;
	else same++;
	if (result.wrong.length > 0 || (verbose && result.known.length > 0)) console.log([`# ${title}`, ...result.wrong, ...(verbose ? result.known : [])].join("\n  "));
};

for (const p of asked) {
	const at = path.resolve(p);
	const config = fs.statSync(at).isDirectory() ? path.join(at, "tsconfig.json") : at;
	tell(slashes(p), compare(slashes(config), slashes(path.dirname(config))));
}
if (asked.length === 0) {
	const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-files-")));
	const dir = path.join(temp, "project");
	const own = path.join(temp, "own");
	fs.mkdirSync(dir);
	fs.mkdirSync(own);
	for (const name of projects()) {
		for (const [title, extra] of [["", []], ...casesOf(name)]) {
			const { args } = lay(dir, own, name, extra, true);
			const at = args.indexOf("-p");
			const config = slashes(path.join(dir, at < 0 ? "" : args[at + 1], "tsconfig.json"));
			try {
				if (ts.readConfigFile(config, ts.sys.readFile).config?.references) {
					const build = new ProjectBuild(config, {});
					build.build();
					build.close();
				}
			} catch {
				// Why it cannot be built is said below, or does not matter.
			}
			tell(`${name}${title === "" ? "" : `, ${title.trim()}`}`, compare(config, slashes(dir), hasVersions(dir)));
		}
	}
	process.chdir(os.tmpdir());
	fs.rmSync(temp, { recursive: true, force: true });
}
if (refused.length > 0 && (verbose || asked.length > 0)) console.log(["Not compared:", ...refused].join("\n  "));
console.log(`${same} programs have TypeScript's files in its order, ${files} in all; ${differs} differ, ${refused.length} are refused and not compared`);
process.exitCode = differs > 0 || (asked.length > 0 && refused.length > 0) ? 1 : 0;
