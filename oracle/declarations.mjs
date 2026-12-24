// node oracle/declarations.mjs FILE.ts...        the declarations TypeScript 5.9.3 writes for each file
// node oracle/declarations.mjs --write               golden/declarations/NAME.d.ts of each NAME.ts there
// node oracle/declarations.mjs --compare [FILE.ts...]
//
// The last form prints where `bloodmoon --declarations FILE.ts` differs from the first form, for
// the given files or for every fixture in golden/ and golden/declarations/. What Bloodmoon refuses to write is not a
// difference; it is counted. It runs ../bloodmoon.exe, or $BLOODMOON: build it first with
// `blood build --dev -o bloodmoon.exe`.
//
// Of a FILE.d.ts it is what roblox-ts puts in the output of a project that has declarations.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const ts = createRequire(path.join(here, "node_modules/roblox-ts/package.json"))("typescript");
const { transformDeclarationFile } = createRequire(import.meta.url)("roblox-ts/out/Project/functions/transformDeclarationFile.js");
const golden = path.join(here, "../golden");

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

/**
 * Files with a union nobody wrote whose members TypeScript met in another order than Bloodmoon
 * did, which docs/support.md lists as a difference. Nothing else in them may differ.
 * golden_tests.blood has the same list.
 */
const REORDERED = ["golden/declarations/order.ts"];

/** The text of a declaration file with the members of every union sorted, and the rest as it is. */
function sorted(text) {
	const source = ts.createSourceFile("a.d.ts", text, ts.ScriptTarget.ESNext, true);
	const write = node => {
		const parts = [];
		node.forEachChild(c => void parts.push([c.getStart(source), c.end, write(c)]));
		if (ts.isUnionTypeNode(node)) return parts.map(p => p[2]).sort().join(" | ");
		let out = "";
		let at = node.getStart(source);
		for (const [start, end, inner] of parts) {
			out += text.slice(at, start) + inner;
			at = end;
		}
		return out + text.slice(at, node.end);
	};
	const lead = text.slice(0, source.getStart(source));
	return lead + write(source) + text.slice(source.end);
}

const exe = process.env.BLOODMOON ?? path.join(here, "../bloodmoon.exe");
let same = 0;
let refused = 0;
let reordered = 0;
let differing = 0;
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
	if (run.status !== 0) {
		console.log(`# ${name}: refused\n${(run.stderr || String(run.error)).trim().split("\n").map(l => `  ${l}`).join("\n")}`);
		refused += 1;
		continue;
	}
	if (run.stdout === theirs) {
		same += 1;
		continue;
	}
	if (REORDERED.includes(path.relative(path.join(here, ".."), file).replaceAll("\\", "/")) && sorted(run.stdout) === sorted(theirs)) {
		reordered += 1;
		continue;
	}
	differing += 1;
	console.log(`# ${name}`);
	const [x, y] = [theirs.split("\n"), run.stdout.split("\n")];
	let shown = 0;
	for (let i = 0; i < Math.max(x.length, y.length) && shown < 4; i++) {
		if (x[i] === y[i]) continue;
		console.log(`  ${i + 1} TypeScript ${x[i]}\n  ${i + 1} Bloodmoon  ${y[i]}`);
		shown += 1;
	}
}
if (comparing) console.log(`${same} the same, ${reordered} with a union in another order, ${refused} refused, ${differing} differ`);
