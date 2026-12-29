// node tests/scripts/format-settings.mjs [-v] [--random=N] [--seed=N]
// Whether `bloodmoon fmt` finds the same files and the same options as the Prettier that tests/reference/prettier/
// pins. Makes small projects in a temporary folder:
//   - written ones, for what each kind of config file can say, and what is refused
//   - N random ones (400 without --random), with several config files and ignore files at once
//   - some for the command itself: which files it takes, and the exit code
// What Bloodmoon refuses and Prettier takes only counts, unless a project here says otherwise. Exits
// with 1 when the two say something else. `BLOODMOON` names another program than ./bloodmoon.exe.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { prettier, program, root } from "../reference/prettier/lib.mjs";

const args = process.argv.slice(2);
const verbose = args.includes("-v");
const number = (name, other) => Number(args.find(a => a.startsWith(`--${name}=`))?.split("=")[1] ?? other);
const temporary = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-fmt-")));
const theirProgram = path.join(root, "tests/reference/prettier/node_modules/prettier/bin/prettier.cjs");
const counts = new Map();
let shown = 0;
let made = 0;

/** Writes a project of `files`, by their paths, and gives its folder. */
function project(files) {
	const folder = path.join(temporary, String(made++));
	// The search for .editorconfig ends where a repository begins.
	fs.mkdirSync(path.join(folder, ".git"), { recursive: true });
	for (const [name, text] of Object.entries(files)) {
		const at = path.join(folder, name);
		fs.mkdirSync(path.dirname(at), { recursive: true });
		fs.writeFileSync(at, typeof text === "string" ? text : JSON.stringify(text, undefined, "\t"));
	}
	return folder;
}

function report(result, what, files, theirs, ours) {
	counts.set(result, (counts.get(result) ?? 0) + 1);
	if (result === "the same" || result === "refused by both") return;
	if (result === "refused by Bloodmoon only" ? !verbose : shown++ >= 10) return;
	console.log(`${result}: ${what}`);
	for (const [name, text] of Object.entries(files)) if (text !== "") console.log(`  --- ${name}\n${(typeof text === "string" ? text : JSON.stringify(text)).replace(/^/gm, "    ")}`);
	console.log(`  Prettier:  ${theirs}\n  Bloodmoon: ${ours}`);
}

/** The options that count for TypeScript, with Prettier's defaults. */
const DEFAULTS = {
	printWidth: 80, tabWidth: 2, useTabs: false, semi: true, singleQuote: false, jsxSingleQuote: false, bracketSpacing: true,
	bracketSameLine: false, singleAttributePerLine: false, experimentalTernaries: false, quoteProps: "as-needed", trailingComma: "all",
	endOfLine: "lf", arrowParens: "always", objectWrap: "preserve", experimentalOperatorPosition: "end", embeddedLanguageFormatting: "auto",
	insertPragma: false, requirePragma: false, checkIgnorePragma: false,
};
/** No end is a large number for Bloodmoon. */
const width = value => (value === Infinity ? 1e9 : value);

/** What Prettier says of one file. */
async function stock(folder, name, { config, editorconfig = true, ignorePaths = [".gitignore", ".prettierignore"] } = {}) {
	const file = path.join(folder, name);
	const { ignored } = await prettier.getFileInfo(file, { ignorePath: ignorePaths.map(p => path.join(folder, p)), resolveConfig: false });
	try {
		const options = (await prettier.resolveConfig(file, { editorconfig, useCache: false, config: config && path.join(folder, config) })) ?? {};
		// Prettier looks at the values only when it formats.
		await prettier.format("a;", { ...options, filepath: file, parser: options.parser ?? "typescript" });
		const known = Object.fromEntries(Object.keys(DEFAULTS).map(key => [key, options[key] ?? DEFAULTS[key]]));
		return { ignored, options: { ...known, printWidth: width(known.printWidth) } };
	} catch (error) {
		return { ignored, error: error.message };
	}
}

/** Compares the options of some files of a project. */
async function compare(what, files, names, flags = {}) {
	const folder = project(files);
	const words = ["fmt", "--settings"];
	if (flags.config) words.push("--config", flags.config);
	if (flags.editorconfig === false) words.push("--no-editorconfig");
	for (const one of flags.ignorePaths ?? []) words.push("--ignore-path", one);
	const ran = spawnSync(program, [...words, ...names], { cwd: folder, encoding: "utf8" });
	const lines = ran.stdout.trim().split("\n");
	for (const [i, name] of names.entries()) {
		let ours;
		try {
			ours = JSON.parse(lines[i]);
		} catch {
			ours = { stopped: ran.stderr.split("\n")[0] || String(ran.error) };
		}
		const theirs = await stock(folder, name, flags);
		const label = `${what}, ${name}`;
		if (ours.stopped !== undefined || ours.ignored !== theirs.ignored) report("different", label, files, JSON.stringify(theirs), JSON.stringify(ours));
		else if (flags.refused) report(ours.error?.includes(flags.refused) ? "the same" : "different", label, files, `(to be refused with "${flags.refused}")`, JSON.stringify(ours));
		else if (ours.error && theirs.error) report("refused by both", label);
		else if (theirs.error) report("refused by Prettier only", label, files, theirs.error, JSON.stringify(ours));
		else if (ours.error) report("refused by Bloodmoon only", label, files, "", ours.error);
		else {
			const apart = Object.keys(DEFAULTS).filter(key => theirs.options[key] !== ours.options[key]);
			const pick = options => apart.map(key => `${key}: ${options[key]}`).join(", ");
			report(apart.length === 0 ? "the same" : "different", label, files, pick(theirs.options), pick(ours.options));
		}
	}
}

/** Compares which files `--check` names, and the exit code. */
function command(what, files, words, { code, refused } = {}) {
	const folder = project(files);
	const run = (first, rest) => spawnSync(first, [...rest, ...words], { cwd: folder, encoding: "utf8" });
	const theirs = run(process.execPath, [theirProgram, "--list-different"]);
	const ours = run(program, ["fmt", "--check"]);
	// Prettier also names files of other languages.
	const named = ran => ran.stdout.split("\n").filter(name => /\.(tsx?|json)$/.test(name));
	const said = (ran, status = ran.status === 1 && named(ran).length === 0 ? 0 : ran.status) => `exit ${status}: ${named(ran).join(" ")}`;
	const label = `${what}: ${words.join(" ")}`;
	const wanted = refused ? "exit 2: " : said(theirs, code);
	const isSame = said(ours) === wanted && (!refused || ours.stderr.includes(refused));
	report(isSame ? "the same" : "different", label, files, `${wanted}\n${theirs.stderr}`, `${said(ours)}\n${ours.stderr}`);
}

// Written projects. The first file is the one asked about.
const some = { semi: false, tabWidth: 4 };
const yaml = "# note\nsemi: false\ntabWidth: 4 # four\noverrides:\n  - files: '*.tsx'\n    options:\n      singleQuote: true\n  - files:\n    - \"src/**\"\n    excludeFiles: [\"*.d.ts\"]\n    options: { printWidth: 100, arrowParens: avoid }\n";
const three = ["a.ts", "src/b.tsx", "src/deep/c.d.ts"];
await compare("no config", {}, three);
await compare(".prettierrc as JSON", { ".prettierrc": some }, three);
await compare(".prettierrc as YAML", { ".prettierrc": yaml }, three);
await compare(".prettierrc without anything", { ".prettierrc": "", "../.prettierrc": "" }, three);
await compare(".prettierrc.json", { ".prettierrc.json": `﻿${JSON.stringify(some)}` }, three);
await compare(".prettierrc.json with a comment", { ".prettierrc.json": "{ // no\n}" }, ["a.ts"]);
await compare(".prettierrc.json5", { ".prettierrc.json5": "// yes\n{ semi: false, 'tabWidth': +0x4, quoteProps: \"consistent\", }" }, three);
await compare(".prettierrc.yaml", { ".prettierrc.yaml": yaml }, three);
await compare(".prettierrc.yml", { ".prettierrc.yml": yaml }, three);
await compare("package.json", { "package.json": { name: "a", prettier: some } }, three);
await compare("package.json without prettier", { "package.json": { name: "a" }, ".prettierrc": some }, three);
await compare("package.json that is wrong", { "package.json": "{ prettier", ".prettierrc": some }, three);
await compare("package.yaml", { "package.yaml": "name: a\nprettier:\n  semi: false\n" }, three);
await compare("the nearest one", { ".prettierrc": some, "src/.prettierrc": { useTabs: true }, "src/deep/package.json": { name: "x" } }, three);
await compare("an empty one stops the search", { ".prettierrc": some, "src/.prettierrc": "" }, three);
await compare("the order", { ".prettierrc": some, ".prettierrc.json": { useTabs: true }, "package.json": { prettier: { singleQuote: true } } }, three);
await compare("--config", { ".prettierrc": some, "conf/other.json": { useTabs: true, overrides: [{ files: "*.ts", options: { semi: false } }, { files: "../src/*", options: { semi: false } }] } }, three, { config: "conf/other.json" });
await compare("--config without an ending", { conf: yaml }, three, { config: "conf" });
await compare("$schema", { ".prettierrc": { $schema: "x", semi: false } }, ["a.ts"]);
await compare("unknown options", { ".prettierrc": { semii: false, foo: { a: [1, "x"] } } }, ["a.ts"]);
await compare("options of other languages", { ".prettierrc": { proseWrap: "always", vueIndentScriptAndStyle: true, htmlWhitespaceSensitivity: "ignore" } }, ["a.ts"]);
for (const [name, values] of Object.entries({
	arrowParens: ["avoid", "always", "x", true], bracketSameLine: [true, "true"], objectWrap: ["collapse", "preserve", "keep"], bracketSpacing: [false, 0],
	semi: [false, "no", 1], experimentalOperatorPosition: ["start", "middle"], experimentalTernaries: [true], singleQuote: [true, "yes"], jsxSingleQuote: [true],
	quoteProps: ["consistent", "preserve", "as-needed", "never"], trailingComma: ["es5", "none", "all", "foo", false, ["es5"]], singleAttributePerLine: [true],
	checkIgnorePragma: [true], insertPragma: [true], requirePragma: [true], useTabs: [true, "tab"], printWidth: [100, 0, 1.5, "80", true], tabWidth: [8, 0, 2.5, "4"],
	endOfLine: ["lf", "crlf", "cr", "auto", "LF"], embeddedLanguageFormatting: ["off", "auto", "on"], proseWrap: [3], parser: ["typescript"], plugins: [[]],
	rangeStart: [0], cursorOffset: [-1], jsxBracketSameLine: [true],
})) for (const value of values) await compare(`${name}: ${JSON.stringify(value)}`, { ".prettierrc": { [name]: value } }, ["a.ts"]);
for (const [name, text] of Object.entries({
	".prettierrc.js": "export default {}", "prettier.config.mjs": "export default {}", "prettier.config.ts": "export default {}", ".prettierrc.cjs": "module.exports = {}",
	".prettierrc.toml": "semi = false", ".prettierrc": '"a-package"', "package.json": '{ "prettier": "a-package" }',
})) await compare("a config that cannot be read here", { [name]: text }, ["a.ts"], { refused: name });
await compare("another parser", { ".prettierrc": { overrides: [{ files: "*.ts", options: { parser: "babel-ts" } }] } }, ["a.ts"], { refused: "babel-ts" });
await compare("plugins", { ".prettierrc": { plugins: ["prettier-plugin-x"] } }, ["a.ts"], { refused: "plugins" });
for (const text of ["3", "true", "[1", "semi: false\n semi: true", "semi: false\nsemi: true", '{"overrides":{"files":"*.ts"}}', '{"overrides":[null]}', '{"overrides":[{"options":{"semi":false}}]}', '{"overrides":[{"files":""}]}'])
	await compare("a wrong config", { ".prettierrc": text }, ["a.ts"]);
const editor = "root = true\n[*]\nindent_style = tab\nindent_size = 4\nmax_line_length = 100\nend_of_line = crlf\n[*.tsx]\nindent_style = space\nquote_type = single\n[{src,lib}/**.ts]\nmax_line_length = off\n";
await compare(".editorconfig", { ".editorconfig": editor }, three);
await compare(".editorconfig and .prettierrc", { ".editorconfig": editor, ".prettierrc": { useTabs: false } }, three);
await compare(".editorconfig without --config", { ".editorconfig": editor, x: "semi: false" }, three, { config: "x" });
await compare("--no-editorconfig", { ".editorconfig": editor }, three, { editorconfig: false });
await compare(".editorconfig in several folders", { ".editorconfig": editor, "src/.editorconfig": "[*]\ntab_width = 3\n[*.ts]\nindent_size = tab\n", "src/deep/.editorconfig": "[c.*]\nindent_style=space\nindent_size=5" }, three);
await compare(".editorconfig behind a repository", { ".editorconfig": editor, "src/.git/HEAD": "" }, three);
await compare(".editorconfig that is wrong", { ".editorconfig": `${editor}\nwhat` }, three);
await compare("--ignore-path", { ignores: "src/*\n!src/b.tsx", ".prettierignore": "a.ts" }, three, { ignorePaths: ["ignores"] });
await compare("node_modules", {}, ["node_modules/a.ts", "src/node_modules/b/c.ts"]);

// Random projects.
let state = number("seed", 1);
const random = below => {
	state = (state + 0x6d2b79f5) | 0;
	let t = Math.imul(state ^ (state >>> 15), 1 | state);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * below);
};
const pick = list => list[random(list.length)];
const several = (most, make) => Array.from({ length: random(most + 1) }, make);
const folders = ["", "", "src/", "src/deep/", "lib/"];
const targets = ["a.ts", "b.tsx", "src/a.ts", "src/b.test.ts", "src/deep/a.d.ts", "src/deep/b c.ts", "lib/(x)/[y].tsx", "lib/.hidden.ts"];
const globs = ["*", "*.ts", "*.tsx", "*.{ts,tsx}", "*.d.ts", "**/*.ts", "**.ts", "src/**", "src/*", "src/**/*.ts", "**/deep/**", "./src/*.ts", "a.ts", "[ab].ts", "?.ts", "!*.ts", "deep", "src/deep", "**/b*", "*.test.*", "{src,lib}/**/*.tsx", "lib/**/.*", "@(a|b).ts", "[!a].ts"];
const values = { semi: [true, false], tabWidth: [1, 3, 8], useTabs: [true, false], printWidth: [60, 120], singleQuote: [true], trailingComma: ["none", "es5"], arrowParens: ["avoid"], endOfLine: ["crlf", "auto"], quoteProps: ["consistent"], bogus: [1] };
const choice = () => Object.fromEntries(several(3, () => pick(Object.keys(values))).map(name => [name, pick(values[name])]));
const config = () => ({
	...choice(),
	...(random(2) ? { overrides: several(3, () => ({ files: random(2) ? pick(globs) : [pick(globs), pick(globs)], ...(random(3) ? {} : { excludeFiles: random(2) ? pick(globs) : [pick(globs)] }), ...(random(8) ? { options: choice() } : {}) })) } : {}),
});
/** A value as YAML, with the ways to write it mixed. */
const written = (value, indent) => {
	if (typeof value !== "object") return typeof value === "string" && !/^[a-z0-9]+$/.test(value) ? pick([JSON.stringify(value), `'${value}'`]) : String(value);
	if (random(4) === 0) return JSON.stringify(value);
	const list = Array.isArray(value);
	const entries = Object.entries(value);
	if (entries.length === 0) return list ? "[]" : "{}";
	return entries.map(([name, one]) => {
		const inner = written(one, `${indent}  `);
		const isBlock = inner.startsWith("\n");
		return `\n${indent}${list ? "-" : `${name}:`}${isBlock ? (list && random(2) ? ` ${inner.trimStart()}` : inner) : ` ${inner}`}${isBlock || random(5) ? "" : " # note"}`;
	}).join("");
};
const editorValues = ["indent_style = tab", "indent_style = space", "indent_size = 3", "indent_size = tab", "tab_width = 5", "max_line_length = 90", "max_line_length = off", "end_of_line = crlf", "end_of_line = LF", "quote_type = single", "Indent_Size=6", "tab_width = x", "; note", ""];
const sections = ["*", "*.ts", "*.{ts,tsx}", "src/**", "src/*.ts", "/a.ts", "**/deep/*", "[ab].ts", "{a,b}.*", "b?c.ts", "lib/**", "[!a].ts", "*.test.ts", "**.tsx", "{a}.ts", "(x)/*"];
const rules = ["*.ts", "*.tsx", "/a.ts", "src", "src/", "/src/*", "!src/a.ts", "!*.d.ts", "deep", "**/deep", "src/**", "!src/deep/", "b*", "# note", "", "[ab].ts", "lib/**/*.tsx", "B.TSX", "\\!x", "a.ts  ", "!/lib", "?.ts"];
for (let i = 0; i < number("random", 400); i++) {
	const files = {};
	for (const folder of several(2, () => pick(folders))) {
		const value = config();
		const text = written(value, "").trimStart();
		const [name, content] = pick([[".prettierrc", JSON.stringify(value)], [".prettierrc", text], [".prettierrc.yaml", text], [".prettierrc.yml", text], [".prettierrc.json", JSON.stringify(value)], [".prettierrc.json5", JSON.stringify(value)], ["package.json", JSON.stringify({ name: "x", prettier: value })]]);
		files[folder + name] = content;
	}
	for (const folder of several(2, () => pick(folders))) files[`${folder}.editorconfig`] = [...(random(5) ? [] : ["root = true"]), ...several(3, () => [`[${pick(sections)}]`, ...several(3, () => pick(editorValues))].join("\n"))].join("\n");
	if (random(2)) files[".prettierignore"] = several(4, () => pick(rules)).join(pick(["\n", "\r\n"]));
	if (random(3) === 0) files[".gitignore"] = several(3, () => pick(rules)).join("\n");
	await compare(`random ${i}`, files, targets);
}

// The command. Every file of these is written badly.
const bad = "const a = {b:1}\n";
const tree = { "a.ts": bad, "b.tsx": bad, "good.ts": "const a = 1;\n", "src/a.ts": bad, "src/B.ts": bad, "src/deep/c.d.ts": bad, "src/deep/_d.ts": bad, "node_modules/x/a.ts": bad, "src/node_modules/y.ts": bad, "lib/[x].ts": bad, "lib/.h.ts": bad };
for (const words of [["."], ["src"], ["src/"], ["./src", "a.ts"], ["a.ts", "a.ts", "./a.ts"], ["*.ts"], ["**/*.ts"], ["src/*.ts"], ["src/**/*.{ts,tsx}"], ["{a,b}.{ts,tsx}"], ["**/*.ts", "!src"], ["**/*.ts", "!src/**"], ["**/*.ts", "!**/a.ts"], [".", "!src/deep"], ["src", "!a.ts"], ["lib/[x].ts"], ["lib"], ["lib/*.ts"], ["good.ts"], ["nothing"], ["nothing/*.ts", "a.ts"], ["node_modules/x/a.ts"], ["node_modules"], ["src/../a.ts"], ["a.ts", "!a.ts"], ["!a.ts"], ["src/[a-b].ts"], ["src/?.ts"], ["../fixtures/*.ts"], [".//src//*.ts"]])
	command("files", tree, words);
const json = { ...tree, "tsconfig.json": "{ // a\n}", "src/package.json": '{"a":[1]}', "good.json": "{}\n", "src/x.json5": "{ }", ".hidden.json": "[ ]" };
for (const words of [["."], ["src"], ["*.json"], ["**/*.{ts,json}"], ["tsconfig.json"], ["good.json"], [".", "!**/*.json"]]) command("JSON files", json, words);
command("JSON files left out", { ...json, ".prettierignore": "*.json" }, ["."]);
command("a comment in package.json", { "package.json": "{ // a\n}", "a.ts": bad }, ["."]);
command("ignored files", { ...tree, ".prettierignore": "src\n!src/a.ts\n/b.tsx" }, ["."]);
command("an ignored file by name", { ...tree, ".prettierignore": "a.ts" }, ["a.ts"]);
command("a syntax error", { "a.ts": "let = = 1", "b.ts": bad }, ["."]);
command("a wrong option", { "a.ts": bad, ".prettierrc": { semi: 1 } }, ["."], { code: 2 });
command("a config that is not read", { "a.ts": bad, ".prettierrc.js": "export default {}" }, ["."], { refused: ".prettierrc.js" });
command("@format", { "a.ts": `/** @format */\n${bad}`, "b.ts": bad, ".prettierrc": { requirePragma: true } }, ["."]);
command("@noformat", { "a.ts": `/** @noformat */\n${bad}`, "b.ts": bad, ".prettierrc": { checkIgnorePragma: true } }, ["."]);
command("no config", { "a.ts": "const a = 1\n", ".prettierrc": { semi: false } }, [".", "--no-config"]);

// What is written, byte for byte.
for (const [what, files, name] of [
	["a byte order mark", { "a.ts": `﻿${bad}` }, "a.ts"],
	["line breaks", { "a.ts": "const a = {b:1}\r\n// x\r\n" }, "a.ts"],
	["line breaks that stay", { "a.ts": "const a = {b:1}\r\n// x\r\n", ".prettierrc": { endOfLine: "auto" } }, "a.ts"],
	["line breaks for Windows", { "a.ts": `${bad}/*\n * x\n */\n`, ".prettierrc": { endOfLine: "crlf" } }, "a.ts"],
	["an empty file", { "a.ts": " \n\n" }, "a.ts"],
	["an empty file with a mark", { "a.ts": "﻿\n" }, "a.ts"],
	["insertPragma", { "a.ts": bad, ".prettierrc": { insertPragma: true } }, "a.ts"],
	["insertPragma after a comment", { "a.ts": `#!/usr/bin/env node\n/**\n * Says so.\n * @flow strict\n */\n\n${bad}`, ".prettierrc": { insertPragma: true } }, "a.ts"],
	["insertPragma in a good file", { "a.ts": "const a = 1;\n", ".prettierrc": { insertPragma: true } }, "a.ts"],
	["JSON with comments", { "tsconfig.json": "\uFEFF// a\r\n{'b': [1,2,], c: { // d\r\n} /* e */}", ".prettierrc": { useTabs: true, trailingComma: "all", insertPragma: true } }, "tsconfig.json"],
	["package.json", { "package.json": '{"b": [1,2], "c": {}, "d": {"e": .5}}', ".prettierrc": { insertPragma: true } }, "package.json"],
	["package.json with requirePragma", { "package.json": "{ }", ".prettierrc": { requirePragma: true } }, "package.json"],
	["JSON with requirePragma", { "a.json": "{ }", ".prettierrc": { requirePragma: true } }, "a.json"],
	["JSON with another parser", { "a.json": "{ a: [1,\n2], 'b': 'c\"' }", ".prettierrc": { singleQuote: true, overrides: [{ files: "*.json", options: { parser: "json5" } }] } }, "a.json"],
	["JSON with commas", { "a.json": "{\n'a': [1,\n2] }", ".prettierrc": { overrides: [{ files: "*.json", options: { parser: "jsonc" } }] } }, "a.json"],
	["overrides", { "a.d.ts": bad, ".prettierrc": { overrides: [{ files: "*.d.ts", options: { semi: false, bracketSpacing: false } }] } }, "a.d.ts"],
]) {
	const [one, two, three] = [project(files), project(files), project(files)];
	spawnSync(process.execPath, [theirProgram, "--write", "."], { cwd: one });
	const ran = spawnSync(program, ["fmt"], { cwd: two, encoding: "utf8" });
	const piped = spawnSync(program, ["fmt", "--stdin-filepath", name], { cwd: three, input: files[name], encoding: "utf8" });
	const [theirs, ours] = [one, two].map(folder => fs.readFileSync(path.join(folder, name), "utf8"));
	report(theirs === ours && theirs === piped.stdout && ran.status === 0 ? "the same" : "different", `written: ${what}`, files, JSON.stringify(theirs), `${JSON.stringify(ours)} ${JSON.stringify(piped.stdout)} ${ran.stderr}`);
}

fs.rmSync(temporary, { recursive: true });
console.log([...counts].map(([result, count]) => `${count} ${result}`).join(", "));
process.exitCode = counts.has("different") || counts.has("refused by Prettier only") ? 1 : 0;
