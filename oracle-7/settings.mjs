// A project's settings, said so that TypeScript 7.1.2 means by them what 5.9.3 does. This is no
// makeshift of the oracle: projects keep the settings roblox-ts asks for, and what reads them for 7
// has to do the same. `translated` gives the settings and a line for each it changed.
//
// What 7 refuses:
// - `downlevelIteration`: left out. See library.mjs for what that takes.
// - `moduleResolution: node10`: `bundler`, without `exports` and `imports` of a package.json.
//   NOT EXACT: a package that has only `exports` is as unknown as before, but `bundler` also reads
//   `.mts` and `.cts` endings, and other conditions of `typesVersions` may count.
// - `baseUrl`: `paths`, `*` for all of it, and the folder again at the end of each pattern there was.
//   NOT EXACT: a pattern of `paths` that finds nothing tries `baseUrl` with the whole name, which is what
//   the added path says, but `traceResolution` and the text of an import that 7 writes may differ.
// - `esModuleInterop: false` and `allowSyntheticDefaultImports: false`: always on in 7, and `esModuleInterop` is off in 5.9.3
//   when a project does not say it. WE HELP: types.mjs takes from 6.0.3 what it changes.
// - TS2497, of `import * as f` and `import { f }` of `export =` a function or class: gone in 7, whatever the setting.
//   WE HELP: types.mjs takes a file that has it from 6.0.3, all of it.
// - `ignoreDeprecations`: left out.
// - `target: ES5`, which is also what 5.9.3 takes when a project does not say it: ES2015. WE HELP: types.mjs takes from 6.0.3 what
//   ES5 changes.
// Old defaults that 7 has changed, written out (all of them are in DEFAULTS.md):
// - `types`: `*`, every package of the type roots.
// - `noUncheckedSideEffectImports`: false.
// - `rootDir`: 7 takes the folder of the settings and 5.9.3 the one that all files share, and 7 says so (TS5011) when there is an
//   `outDir`. Nothing is written here, so without `rootDir` what says where to write is left out.
// `noEmit` stays what the project says: with it both keep back what guards the JavaScript they write, such as a variable `exports`
// (TS2441), and 5.9.3 says that of most projects. Nobody asks for files here. What 7 says there and 5.9.3 does not:
// - TS2441 of the name `Object`, as in `import Object from "@rbxts/object-utils"`. WE HELP: types.mjs drops it.
// - TS2354 and TS2343 of a missing `tslib`, with `importHelpers`, of more imports. WE HELP: types.mjs takes them from 6.0.3.
// The files are listed as 5.9.3 finds them, so what `include` means is not in question.
// `plugins`, `composite`, `incremental` and what they write are left out: nothing is written here.
import path from "node:path";

const slashes = file => file.replaceAll("\\", "/");

/** The settings of the file `config` by TypeScript 5.9.3, as it reads them. */
export function parsed(ts, config) {
	const host = { ...ts.sys, onUnRecoverableConfigFileDiagnostic: d => { throw new Error(ts.flattenDiagnosticMessageText(d.messageText, "\n")); } };
	return ts.getParsedCommandLineOfConfigFile(config, {}, host);
}

/** `{ json, notes }`: the text of a tsconfig.json for 7 (or 6) in the folder of `config`. */
export function translated(ts, config) {
	const all = parsed(ts, config);
	const dir = path.dirname(config);
	const old = all.options;
	const relative = file => {
		const r = slashes(path.relative(dir, file));
		return r.startsWith(".") || path.isAbsolute(r) ? r : `./${r}`;
	};
	const now = ts.convertToTSConfig(all, config, ts.sys).compilerOptions;
	const notes = [];
	for (const k of ["incremental", "tsBuildInfoFile", "composite", "plugins", "sourceMap"]) delete now[k];
	// `convertToTSConfig` writes what `verbatimModuleSyntax` brings with it, and said, it means more (TS2865, TS2866).
	if (old.isolatedModules === undefined) delete now.isolatedModules;
	for (const k of ["ignoreDeprecations", "downlevelIteration"]) {
		if (k in now) notes.push(`${k}: left out`);
		delete now[k];
	}
	for (const k of ["esModuleInterop", "allowSyntheticDefaultImports"]) {
		if (now[k] === false) {
			delete now[k];
			notes.push(`${k}: was off, always on in 7 (not exact)`);
		}
	}
	if (old.moduleResolution === ts.ModuleResolutionKind.Node10) {
		now.moduleResolution = "bundler";
		now.resolvePackageJsonExports = false;
		now.resolvePackageJsonImports = false;
		now.resolveJsonModule = old.resolveJsonModule === true;
		notes.push("moduleResolution node10: bundler, without exports and imports of a package.json");
	}
	if (old.baseUrl !== undefined || old.paths) {
		const base = old.baseUrl ?? old.pathsBasePath ?? dir;
		const paths = {};
		for (const [k, places] of Object.entries(old.paths ?? {})) {
			const found = places.map(p => relative(path.resolve(base, p)));
			if (old.baseUrl !== undefined) found.push(relative(path.join(old.baseUrl, k)));
			paths[k] = [...new Set(found)];
		}
		if (old.baseUrl !== undefined) {
			paths["*"] ??= [relative(path.join(old.baseUrl, "*"))];
			notes.push("baseUrl: paths");
		}
		delete now.baseUrl;
		now.paths = paths;
	}
	if ((old.target ?? ts.ScriptTarget.ES5) <= ts.ScriptTarget.ES5) {
		now.target = "es2015";
		notes.push("target ES5: ES2015 (7 has no ES5)");
	}
	if (old.rootDir === undefined) for (const k of ["outDir", "declarationDir", "sourceRoot", "mapRoot"]) delete now[k];
	if (!old.types) now.types = ["*"];
	now.noUncheckedSideEffectImports = old.noUncheckedSideEffectImports ?? false;
	// A project it refers to is read by the declarations that it has written, or its sources would be under no `rootDir` (TS6059).
	const references = all.projectReferences?.map(r => ({ path: relative(r.path) }));
	return { json: JSON.stringify({ compilerOptions: now, files: all.fileNames.map(relative), references }, undefined, "\t"), notes };
}
