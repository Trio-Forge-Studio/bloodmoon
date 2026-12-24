// What stock roblox-ts says about each of some files, compiled on its own.
//   node oracle/diagnose.mjs FILE.ts...   prints it
//   diagnose({ "a.ts": text })            answers { "a.ts": [{ start, length, code, text }] }
//
// The files share one program, which is what makes this fast. Only the order of a union's members
// tells: it is that in which types were first made, also by the files before. So what speaks of a
// union is asked again of a program that holds nothing but its file.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

process.env.NO_COLOR = "1";
const here = import.meta.dirname;
const require = createRequire(path.join(here, "node_modules/roblox-ts/package.json"));
const load = name => require(path.join(here, "node_modules/roblox-ts/out", name));

/** `start` and `length` count UTF-16 units, as TypeScript does. `code` is `TS1234`, `roblox-ts` or `crash`. */
export function diagnose(files) {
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
	for (const name in files) fs.writeFileSync(path.join(src, name), files[name]);
	const before = process.cwd();
	process.chdir(here);
	try {
		const data = createProjectData(path.join(here, "tsconfig.json"), { ...DEFAULT_PROJECT_OPTIONS });
		// It would go through all the folders again for each file.
		data.rojoResolver ??= RojoResolver.fromPath(data.rojoConfigPath);
		const builder = createProjectProgram(data);
		const paths = createPathTranslator(builder, data);
		const program = builder.getProgram();
		const options = program.getCompilerOptions();
		const host = ts.createCompilerHost(options, true);
		const read = host.getSourceFile;
		host.getSourceFile = (name, ...rest) => program.getSourceFile(name) ?? read(name, ...rest);
		const others = program.getRootFileNames().filter(f => f.endsWith(".d.ts"));
		const ask = (program, name) => {
			// One file at a time: an error in one would keep roblox-ts from checking the next.
			const file = program.getSourceFile(path.join(src, name).replaceAll("\\", "/"));
			const seen = new Set();
			const out = [];
			let diagnostics;
			try {
				diagnostics = compileFiles(program, data, paths, [file]).diagnostics;
			} catch (error) {
				// A few programs crash roblox-ts, which is a refusal too.
				DiagnosticService.flush();
				return [{ start: 0, length: 0, code: "crash", text: error.message.split("\n")[0] }];
			}
			for (const d of diagnostics) {
				if (d.category !== ts.DiagnosticCategory.Error) continue;
				const text = ts.flattenDiagnosticMessageText(d.messageText, "\n");
				if (!d.file) throw new Error(text);
				const code = typeof d.code === "number" ? `TS${d.code}` : "roblox-ts";
				// roblox-ts gives the end of a comment directive as its length.
				const length = text.startsWith("Usage of `@ts-ignore`") ? d.length - d.start : d.length;
				const found = { start: d.start, length, code, text };
				if (seen.has(JSON.stringify(found))) continue;
				seen.add(JSON.stringify(found));
				out.push(found);
			}
			return out.sort((a, b) => a.start - b.start || a.length - b.length);
		};
		const out = {};
		for (const name in files) {
			out[name] = ask(program, name);
			if (out[name].some(d => d.text.includes(" | "))) out[name] = ask(ts.createProgram([...others, path.join(src, name).replaceAll("\\", "/")], options, host), name);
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
	const said = diagnose(files);
	for (const name in said) {
		for (const { start, length, code, text } of said[name]) {
			const line = files[name].slice(0, start).split("\n");
			console.log(`${name}:${line.length}:${line.at(-1).length + 1}+${length} ${code}: ${text}`);
		}
	}
}
