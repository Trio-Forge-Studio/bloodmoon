// node tests/reference/roblox-ts/declarations.mjs FILE.ts...        the declarations TypeScript 6.0.3 writes for each file, in the order of 7.1.2
// node tests/reference/roblox-ts/declarations.mjs --write               tests/fixtures/declarations/NAME.d.ts of each NAME.ts there
// node tests/reference/roblox-ts/declarations.mjs --compare [FILE.ts...]
//
// The last form prints where `bloodmoon --declarations FILE.ts` differs from the first form, for
// the given files or for every fixture in tests/fixtures/ and tests/fixtures/declarations/. The exit code is 1 when one differs or is
// refused that tests/reference/roblox-ts/known.txt does not name, or when that names one that is right. One that TypeScript refuses with the
// same errors counts as the same. It runs ../../../bloodmoon.exe, or $BLOODMOON: build it first with `blood build bloodmoon.main --dev -o bloodmoon.exe`.
//
// Of a FILE.d.ts it is what roblox-ts puts in the output of a project that has declarations.
import "../typescript/on-six.mjs";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { nameOf, unknown } from "./known.mjs";

const here = import.meta.dirname;
const ts = createRequire(path.join(here, "node_modules/roblox-ts/package.json"))("typescript");
const { transformDeclarationFile } = createRequire(import.meta.url)("roblox-ts/out/Project/functions/transformDeclarationFile.js");
const golden = path.join(here, "../../fixtures");

const args = process.argv.slice(2);
const comparing = args[0] === "--compare";
const writing = args[0] === "--write";
if (comparing || writing) args.shift();
const sources = dir => fs.readdirSync(dir).filter(f => /\.tsx?$/.test(f) && !f.endsWith(".d.ts")).map(f => path.join(dir, f));
const own = path.join(golden, "declarations");
const files = args.length > 0 ? args.map(f => path.resolve(f)) : writing ? sources(own) : [...sources(golden), ...sources(own)];

const config = ts.readConfigFile(path.join(here, "tsconfig.json"), ts.sys.readFile).config;
const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, here);
Object.assign(options, { rootDir: undefined, outDir: undefined, noEmit: false, declaration: true });
// Under `tests/reference/typescript/stock.cjs`, which gives 6.0.3 with the order of 7.1.2.
if (ts.version.startsWith("6.")) Object.assign(options, { stableTypeOrdering: true, ignoreDeprecations: "6.0" });
const host = ts.createCompilerHost(options);
host.getCurrentDirectory = () => here;
const read = host.getSourceFile;
const sourceFiles = new Map();
host.getSourceFile = (name, ...rest) => {
	if (!sourceFiles.has(name)) sourceFiles.set(name, read(name, ...rest));
	return sourceFiles.get(name);
};

/** What TypeScript writes, or the errors that keep it from writing. */
function declarations(file) {
	if (file.endsWith(".d.ts")) return transformDeclarationFile({ getCompilerOptions: () => ({ ...options, baseUrl: undefined, paths: undefined }) }, file);
	let text = "";
	// Each on its own, as Bloodmoon has it: the order of a union depends on the whole program.
	const program = ts.createProgram([file], options, host);
	const { diagnostics } = program.emit(program.getSourceFile(file), (_, made) => (text = made), undefined, true);
	if (diagnostics.length === 0) return text;
	return diagnostics.map(d => `error TS${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}\n`).join("");
}

const exe = process.env.BLOODMOON ?? path.join(here, "../../../bloodmoon.exe");
let same = 0;
let refused = 0;
let differing = 0;
const wrong = new Map();
for (const file of files) {
	const theirs = declarations(file);
	const name = path.relative(process.cwd(), file);
	if (writing) {
		fs.writeFileSync(file.replace(/\.tsx?$/, ".d.ts"), theirs);
		continue;
	}
	if (!comparing) {
		if (files.length > 1) console.log(`// ${name}`);
		process.stdout.write(theirs);
		continue;
	}
	const run = spawnSync(exe, ["--project", here, "--declarations", file], { encoding: "utf8", maxBuffer: 1 << 28 });
	const codes = text => [...text.matchAll(/^(?:.*: )?error (TS\d+): /gm)].map(m => m[1]).join(" ");
	if (run.status !== 0 && codes(theirs) !== "" && codes(theirs) === codes(run.stderr)) {
		same += 1;
		continue;
	}
	if (run.status !== 0) {
		console.log(`# ${name}: refused\n${(run.stderr || String(run.error)).trim().split("\n").map(l => `  ${l}`).join("\n")}`);
		refused += 1;
		wrong.set(nameOf(file), "refused");
		continue;
	}
	if (run.stdout === theirs) {
		same += 1;
		continue;
	}
	differing += 1;
	wrong.set(nameOf(file), "differs");
	console.log(`# ${name}`);
	const [x, y] = [theirs.split("\n"), run.stdout.split("\n")];
	let shown = 0;
	for (let i = 0; i < Math.max(x.length, y.length) && shown < 4; i++) {
		if (x[i] === y[i]) continue;
		console.log(`  ${i + 1} TypeScript ${x[i]}\n  ${i + 1} Bloodmoon  ${y[i]}`);
		shown += 1;
	}
}
if (comparing) {
	console.log(`${same} the same, ${refused} refused, ${differing} differ`);
	if (unknown("declarations", wrong, files.map(nameOf), args.length === 0) > 0) process.exitCode = 1;
}
