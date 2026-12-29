// NODE_OPTIONS=--require=.../oracle-7/stock.cjs node .../roblox-ts/out/CLI/cli.js build ...
// Stock roblox-ts, and any transformer it runs, on TypeScript 6.0.3 with the order of 7.1.2: whoever asks for `typescript` gets that
// one, also where a project brings its own. Nothing of roblox-ts, a transformer or the project is changed. ON_SIX says what is mended:
//   (unset)   the order of 7.1.2, and the receivers of 5.9.3: what Bloodmoon is held to
//   six-this  the order of 7.1.2 alone: against the first, the files that need the receivers of 5.9.3
//   shipped   6.0.3 with `stableTypeOrdering`, and nothing else
//   five      5.9.3, of tests/reference/roblox-ts/
// SEVEN names a JSON file with the errors of 7.1.2, `{ "src/a.ts": [{ start, length, code, text }] }`: the end of a path, as much of it as
// tells the file from others. For the files it names, and with a name `*` for all others too, they stand in the place of what 6.0.3 says: their Luau is written where 7.1.2
// takes what 6.0.3 refuses, and what roblox-ts refuses in the files before an error is still told beside it.
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { isIterable, iterable } = require("./library.mjs");
const { asSeven, keepsReceivers } = require("./six.cjs");

const how = process.env.ON_SIX || "";
if (!["", "six-this", "shipped", "five"].includes(how)) throw new Error(`ON_SIX=${how}?`);
// For on-six.mjs.
globalThis.stockOnSix = how || "seven";
const it = how === "five" ? path.join(__dirname, "../roblox-ts/node_modules/typescript/lib/typescript.js") : path.join(__dirname, "node_modules/typescript-6/lib/typescript.js");
if (!fs.existsSync(it)) throw new Error(`${it} is not there: run tests/reference/roblox-ts/setup.mjs and tests/reference/typescript/setup.mjs`);

const find = Module._resolveFilename;
Module._resolveFilename = function (name, ...rest) {
	return /^typescript(\/lib\/(typescript|tsserverlibrary)(\.js)?)?$/.test(name) ? it : find.call(this, name, ...rest);
};
// `import` does not come by there: eslint-plugin-roblox-ts would compare the flags of 5.9.3 with those of 6.0.3.
Module.registerHooks({
	resolve: (name, context, next) => (name === "typescript" ? { url: pathToFileURL(it).href, format: "commonjs", shortCircuit: true } : next(name, context)),
});
// Here, and not where a file is read, as tests/reference/roblox-ts/guesses.mjs reads it by itself to make a change of its own.
const compile = Module.prototype._compile;
Module.prototype._compile = function (text, file, ...rest) {
	if (how === "five" || path.resolve(file) !== path.resolve(it)) return compile.call(this, text, file, ...rest);
	if (how !== "shipped") text = asSeven(text);
	if (how === "") text = keepsReceivers(text);
	const change = (from, to) => {
		if (text.split(from).length !== 2) throw new Error(`typescript.js 6.0.3 has this not once: ${from}`);
		text = text.replace(from, () => to);
	};
	// Also for who makes a program from settings of its own, as the project service of typescript-eslint does.
	change("var stableTypeOrdering = !!compilerOptions.stableTypeOrdering;", "var stableTypeOrdering = true;");
	const head = "function getParsedCommandLineOfConfigFile(configFileName, optionsToExtend, host, extendedConfigCache, watchOptionsToExtend, extraFileExtensions) {";
	// roblox-ts asks for settings that 6 wants to be told to overlook.
	change(head, `${head}\n  optionsToExtend = { ...optionsToExtend, stableTypeOrdering: true, ignoreDeprecations: "6.0" };`);
	// Without `types`, 5.9.3 takes every package of the type roots and 6 none; roblox-ts refuses "*" there.
	change("if (!usesWildcardTypes(options)) {\n    return options.types ?? [];", "if (options.types && !usesWildcardTypes(options)) {\n    return options.types ?? [];");
	change("deduplicate(flatten(options.types.map(", "deduplicate(flatten((options.types ?? [\"*\"]).map(");
	// What a project does not say is what it was in 5.9.3: see DEFAULTS.md.
	change("return compilerOptions.esModuleInterop;\n      }\n      return true;", "return compilerOptions.esModuleInterop;\n      }\n      return false;");
	change("var noUncheckedSideEffectImports = compilerOptions.noUncheckedSideEffectImports !== false;", "var noUncheckedSideEffectImports = compilerOptions.noUncheckedSideEffectImports === true;");
	change("return target ?? 12 /* LatestStandard */;", "return target ?? 1 /* ES5 */;");
	change("} else if (options.configFilePath) {\n    commonSourceDirectory = getDirectoryPath", "} else if (options.composite && options.configFilePath) {\n    commonSourceDirectory = getDirectoryPath");
	// 6 no longer reads `no-default-lib`, by which rules of ESLint know the types of Roblox from those of a project.
	change("return libFiles.has(file.path);", "return libFiles.has(file.path) || file.isDeclarationFile && /^\\/\\/\\/ *<reference no-default-lib=.true./m.test(file.text);");
	const at = "function getPreEmitDiagnostics(program, sourceFile, cancellationToken) {";
	change(at, `${at}
  const own = ofSix(program, sourceFile, cancellationToken);
  let said = sourceFile && errorsOfSeven(sourceFile.fileName);
  if (!said) return own;
  // What a transformer made of a file has other errors than its source, and 7.1.2 doesn't see it. Those of the source go first.
  const changed = sys.readFile(sourceFile.fileName) !== sourceFile.text;
  if (said.length === 0 && changed) return own;
  // Where the transformer took all errors away, those are gone that 6.0.3 has of the source too: $nameof(names) in names itself.
  if (changed && !own.some(d => d.category === 1)) {
    const before = createProgram(program.getRootFileNames(), program.getCompilerOptions());
    const known = new Set(ofSix(before, before.getSourceFile(sourceFile.fileName), cancellationToken).map(d => d.start + " " + d.code));
    said = said.filter(e => !known.has(e.start + " " + e.code.slice(2)));
  }
  // What is wrong with the settings, with a library or with a declaration that is to be written stays what 6.0.3 says.
  const declared = getEmitDeclarations(program.getCompilerOptions()) ? new Set(program.getDeclarationDiagnostics(sourceFile, cancellationToken).map(d => d.start + " " + d.code)) : new Set();
  const stays = d => d.category !== 1 || d.file !== sourceFile || declared.has(d.start + " " + d.code);
  return [...own.filter(stays), ...said.map(e => ({ file: sourceFile, start: e.start, length: e.length, category: 1, code: +e.code.slice(2), messageText: e.text }))];
}
function errorsOfSeven(name) {
  const from = process.env.SEVEN;
  if (!from) return;
  if (errorsOfSeven.from !== from) Object.assign(errorsOfSeven, { from, known: Object.entries(JSON.parse(require("node:fs").readFileSync(from, "utf8"))) });
  const file = "/" + name.replaceAll("\\\\", "/");
  return errorsOfSeven.known.filter(([k]) => file.endsWith("/" + k)).sort(([a], [b]) => b.length - a.length)[0]?.[1] ?? errorsOfSeven.known.find(([k]) => k === "*")?.[1];
}
function ofSix(program, sourceFile, cancellationToken) {`);
	const done = compile.call(this, text, file, ...rest);
	const ts = this.exports;
	// The library lines of library.mjs, as types.mjs gives them to 6.0.3 and 7.1.2. Without them 6.0.3 says TS2802 of loops over `pairs` and
	// maps, in projects that build with 5.9.3. Nothing on the disk changes.
	const readFile = ts.sys.readFile;
	ts.sys.readFile = (name, encoding) => (isIterable(name) && fs.existsSync(name) ? iterable(name) : readFile.call(ts.sys, name, encoding));
	return done;
};
