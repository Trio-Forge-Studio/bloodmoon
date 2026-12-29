// Stock roblox-ts 3.0.0-dev-d850993 as a function: many programs through one start, all in memory.
// It repeats `compileFiles`, but keeps each file's problems apart and writes nothing. It runs on TypeScript 6.0.3 with the order
// of 7.1.2, and so do its errors: where one differs, `tests/reference/typescript/judge.mjs` says what 7.1.2 has.
import "../reference/typescript/on-six.mjs";
import path from "node:path";
import { createRequire } from "node:module";

const project = path.join(import.meta.dirname, "../reference/roblox-ts");
const require = createRequire(path.join(project, "node_modules/roblox-ts/package.json"));
const load = file => require(path.join(project, "node_modules/roblox-ts/out", file));
export const ts = require("typescript");
const { renderAST } = require("@roblox-ts/luau-ast");
const { PathTranslator } = require("@roblox-ts/path-translator");
const { RojoResolver } = require("@roblox-ts/rojo-resolver");
const { DEFAULT_PROJECT_OPTIONS } = load("Shared/constants.js");
const { createProjectData } = load("Project/functions/createProjectData.js");
const { createNodeModulesPathMapping } = load("Project/functions/createNodeModulesPathMapping.js");
const { getParsedCommandLine } = load("Project/functions/getParsedCommandLine.js");
const { getCustomPreEmitDiagnostics } = load("Project/util/getCustomPreEmitDiagnostics.js");
const { DiagnosticService } = load("TSTransformer/classes/DiagnosticService.js");
const { MultiTransformState, transformSourceFile, TransformState } = load("TSTransformer/index.js");
const { createTransformServices } = load("TSTransformer/util/createTransformServices.js");

const data = createProjectData(path.join(project, "tsconfig.json"), { ...DEFAULT_PROJECT_OPTIONS });
const config = path.join(project, "tsconfig.json");
const options = ts.parseJsonConfigFileContent(ts.readConfigFile(config, ts.sys.readFile).config, ts.sys, project).options;
if (ts.version.startsWith("6.")) options.ignoreDeprecations = "6.0";
void getParsedCommandLine;
const src = path.join(project, "src");
const rojo = RojoResolver.fromPath(data.rojoConfigPath);
const runtime = rojo.getRbxPathFromFilePath(path.join(data.projectOptions.includePath, "RuntimeLib.lua"));

const slashes = file => path.resolve(file).replaceAll("\\", "/");
const kept = new Map();
let texts = new Map();
/** The folders of `texts`, which are not on the disk: TypeScript looks for no import in one that is not there. */
let folders = new Set();
const host = ts.createCompilerHost(options, true);
const { fileExists, readFile, getSourceFile } = host;
host.fileExists = file => texts.has(slashes(file)) || fileExists(file);
host.directoryExists = dir => folders.has(slashes(dir)) || ts.sys.directoryExists(dir);
host.readFile = file => texts.get(slashes(file)) ?? readFile(file);
host.getSourceFile = (file, target) => {
	const at = slashes(file);
	if (texts.has(at)) return ts.createSourceFile(file, texts.get(at), target, true);
	if (!kept.has(at)) kept.set(at, getSourceFile(file, target));
	return kept.get(at);
};

/** One TypeScript program over all of `programs`, and its file for each. */
export function typed(programs) {
	texts = new Map(programs.map((text, i) => [slashes(path.join(src, `t${i}.ts`)), text]));
	const program = ts.createProgram([...texts.keys()], options, host);
	return { checker: program.getTypeChecker(), files: [...texts.keys()].map(file => program.getSourceFile(file)) };
}

/**
 * What roblox-ts makes of each program: `{ code }`, or `{ problems, crash }`.
 * A problem has the place it starts at and its text. `modules` are files the programs import.
 */
export function compile(programs, { ext = ".ts", modules = {} } = {}) {
	return compileFiles(Object.fromEntries(programs.map((text, i) => [`p${i}${ext}`, text])), modules);
}

/** The same for files with names, `{ "folder/a.ts": text }`, which can import one another: an answer for each, in their order. */
export function compileFiles(named, modules = {}) {
	texts = new Map(Object.entries(named).map(([name, text]) => [slashes(path.join(src, name)), text]));
	const files = [...texts.keys()];
	for (const [name, text] of Object.entries(modules)) texts.set(slashes(path.join(src, name)), text);
	folders = new Set([...texts.keys()].map(file => path.posix.dirname(file)));
	const program = ts.createProgram([...texts.keys()], options, host);
	const checker = program.getTypeChecker();
	const services = createTransformServices(checker);
	const multi = new MultiTransformState();
	const translator = new PathTranslator(src, options.outDir, undefined, false, true);
	const roots = options.typeRoots.map(RojoResolver.synthetic);
	const mapping = createNodeModulesPathMapping(options.typeRoots);
	return files.map(file => {
		const source = program.getSourceFile(file);
		let code;
		let crash;
		DiagnosticService.flush();
		try {
			DiagnosticService.addDiagnostics(ts.getPreEmitDiagnostics(program, source));
			DiagnosticService.addDiagnostics(getCustomPreEmitDiagnostics(data, source));
			if (!DiagnosticService.hasErrors()) {
				const state = new TransformState(program, data, services, translator, multi, options, rojo, roots, mapping, runtime, checker, "game", source);
				const tree = transformSourceFile(state, source);
				if (!DiagnosticService.hasErrors()) code = renderAST(tree);
			}
		} catch (e) {
			crash = String(e?.message ?? e).split("\n")[0];
		}
		const problems = DiagnosticService.flush().map(d => ({
			at: d.start ?? 0,
			code: d.code,
			text: ts.flattenDiagnosticMessageText(d.messageText, "\n"),
		}));
		return code === undefined ? { problems, crash } : { code, problems };
	});
}
