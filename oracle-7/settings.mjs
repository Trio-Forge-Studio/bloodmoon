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
// - `esModuleInterop: false` and `allowSyntheticDefaultImports: false`: always on in 7.
//   NOT EXACT, nothing says it otherwise: an `import x = require` or `import * as x` of a function, and a
//   default import of a file with `export =`, are judged another way.
// - `ignoreDeprecations`: left out.
// Old defaults that 7 has changed, written out:
// - `types`: `*`, every package of the type roots.
// - `noUncheckedSideEffectImports`: false.
// What 7 says only when it is to write files:
// - TS2441 of `import Object from "@rbxts/object-utils"`, which many projects have: "Compiler reserves name 'Object'".
//   5.9.3 does not say it, with `noEmit` or without. So `noEmit` is set, and what else it keeps back is not known.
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
	now.noEmit = true;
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
	if (!old.types) now.types = ["*"];
	now.noUncheckedSideEffectImports = old.noUncheckedSideEffectImports ?? false;
	return { json: JSON.stringify({ compilerOptions: now, files: all.fileNames.map(relative) }, undefined, "\t"), notes };
}
