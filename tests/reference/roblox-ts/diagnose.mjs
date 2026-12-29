// What is said about each of some files, compiled on its own.
//   node tests/reference/roblox-ts/diagnose.mjs FILE.ts...   prints what the judge says (`tests/reference/typescript/judge.mjs`): TypeScript 7.1.2, or else roblox-ts
// What stock roblox-ts alone says, on the TypeScript that runs with it (6.0.3 under `tests/reference/typescript/stock.cjs`):
//   diagnose({ "a.ts": text })            answers { "a.ts": [{ start, length, code, text }] }
//   diagnose({ "a.ts": text }, written)   also puts the Luau of those it takes in the object `written`
//
// Each file is a program of its own, and only the library is read once for all. In one program they
// would see each other's globals, and a union in a text lists its members in the order their types
// were first made, also by the files checked before.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

process.env.NO_COLOR = "1";
const here = import.meta.dirname;
const require = createRequire(path.join(here, "node_modules/roblox-ts/package.json"));
const load = name => require(path.join(here, "node_modules/roblox-ts/out", name));

/** `start` and `length` count UTF-16 units, as TypeScript does. `code` is `TS1234`, `roblox-ts` or `crash`. */
export function diagnose(files, written) {
	const ts = require("typescript");
	const { createProjectData } = load("Project/functions/createProjectData.js");
	const { createProjectProgram } = load("Project/functions/createProjectProgram.js");
	const { createPathTranslator } = load("Project/functions/createPathTranslator.js");
	const { compileFiles } = load("Project/functions/compileFiles.js");
	const { RojoResolver } = require("@roblox-ts/rojo-resolver");
	const { DEFAULT_PROJECT_OPTIONS } = load("Shared/constants.js");
	const { DiagnosticService } = load("TSTransformer/classes/DiagnosticService.js");
	const src = path.join(here, "src");
	fs.rmSync(src, { recursive: true, force: true });
	fs.mkdirSync(src, { recursive: true });
	// No program may find it: one of TypeScript's tests imports "./first".
	const first = path.join(src, "only-the-library.ts").replaceAll("\\", "/");
	fs.writeFileSync(first, "");
	const before = process.cwd();
	process.chdir(here);
	try {
		const data = createProjectData(path.join(here, "tsconfig.json"), { ...DEFAULT_PROJECT_OPTIONS });
		// It would go through all the folders again for each file.
		data.rojoResolver ??= RojoResolver.fromPath(data.rojoConfigPath);
		const builder = createProjectProgram(data);
		const paths = createPathTranslator(builder, data);
		const library = builder.getProgram();
		const options = library.getCompilerOptions();
		const host = ts.createCompilerHost(options, true);
		const read = host.getSourceFile;
		host.getSourceFile = (name, ...rest) => library.getSourceFile(name) ?? read(name, ...rest);
		const roots = library.getRootFileNames().filter(f => path.resolve(f) !== path.resolve(first));
		const out = {};
		for (const name in files) {
			const at = path.join(src, name).replaceAll("\\", "/");
			fs.writeFileSync(at, files[name]);
			const program = ts.createProgram([...roots, at], options, host);
			const file = program.getSourceFile(at);
			const seen = new Set();
			out[name] = [];
			const made = paths.getOutputPath(at);
			if (written) fs.rmSync(made, { force: true });
			let diagnostics;
			try {
				diagnostics = compileFiles(program, data, paths, [file]).diagnostics;
				if (written && fs.existsSync(made)) written[name] = fs.readFileSync(made, "utf8");
			} catch (error) {
				// A few programs crash roblox-ts, which is a refusal too.
				DiagnosticService.flush();
				out[name].push({ start: 0, length: 0, code: "crash", text: String(error.message ?? error).split("\n")[0] });
				continue;
			}
			for (const d of diagnostics) {
				if (d.category !== ts.DiagnosticCategory.Error) continue;
				const text = ts.flattenDiagnosticMessageText(d.messageText, "\n");
				const code = typeof d.code === "number" ? `TS${d.code}` : "roblox-ts";
				if (!d.file) {
					// Something a program needs of the library is missing, or the library is.
					if (!written) throw new Error(text);
					out[name].push({ start: 0, length: 0, code, text });
					continue;
				}
				// roblox-ts gives the end of a comment directive as its length.
				const length = text.startsWith("Usage of `@ts-ignore`") ? d.length - d.start : d.length;
				const found = { start: d.start, length, code, text };
				if (seen.has(JSON.stringify(found))) continue;
				seen.add(JSON.stringify(found));
				out[name].push(found);
			}
			out[name].sort((a, b) => a.start - b.start || a.length - b.length);
		}
		return out;
	} finally {
		process.chdir(before);
		fs.rmSync(src, { recursive: true, force: true });
		fs.mkdirSync(src);
	}
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	const files = {};
	for (const f of process.argv.slice(2)) files[path.basename(f)] = fs.readFileSync(f, "utf8");
	const { verdicts } = globalThis.stockOnSix ? {} : await import("../typescript/judge.mjs");
	const said = verdicts ? await verdicts(files) : diagnose(files);
	for (const name in said) {
		for (const { start, length, code, text } of said[name]) {
			const line = files[name].slice(0, start).split("\n");
			console.log(`${name}:${line.length}:${line.at(-1).length + 1}+${length} ${code}: ${text}`);
		}
	}
}
