// node tests/reference/eslint/refresh.mjs [NAME...]
// Rewrites what the real ESLint, with its own rules, those of typescript-eslint, of
// eslint-plugin-roblox-ts, of eslint-plugin-unused-imports, of eslint-plugin-simple-import-sort and of
// eslint-plugin-react-hooks, says of each fixture of tests/fixtures/lint, which `packages/lint/src/golden_tests.blood` holds
// `bloodmoon lint` to. NAMEs leave the other fixtures alone. It also writes `packages/lint/src/presets.blood`: the
// rules that are on when nobody says otherwise.
//
// A fixture `tests/fixtures/lint/NAME.ts` (or `.tsx`) is linted with one rule, `roblox-ts/NAME`, unless its
// first line names others: `// rules: roblox-ts/no-null, roblox-ts/lua-truthiness`. Every rule is an
// error there, and ESLint asks them in the order they are listed. Options stand in brackets behind the
// name: `// rules: prefer-const, roblox-ts/prefer-get-players [{ "validateType": true }]`.
// After that line, `// fixes differ: WHY` says that ours are not the rule's fixes there: only the
// problems are compared. `// unused comments: warn` has it report comments that silence nothing, too.
// Two files are written beside it:
//   NAME.txt       one line for each problem: `LINE:COL-LINE:COL SEVERITY RULE MESSAGE`, and when it
//                  has a fix ` => LINE:COL-LINE:COL "TEXT"`, its place and its text, in the source.
//   NAME.fixed.ts  what `eslint --fix` leaves of the file, only when that is another text.
// What ours leaves out on purpose (`meant.mjs`) is not in it.
// Places count lines and UTF-16 units from 1, as ESLint shows them.
//
// It stays on TypeScript 5.9.3, apart from `tests/reference/typescript/judge.mjs`, until typescript-eslint itself takes the new version: on 6.0.3 its rules crash.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const here = import.meta.dirname;
const golden = path.join(here, "../../fixtures/lint");
const json = file => JSON.parse(fs.readFileSync(path.join(here, file), "utf8"));
const wanted = json("package.json").dependencies;
const isCurrent = name => fs.existsSync(path.join(here, "node_modules", name, "package.json")) && json(`node_modules/${name}/package.json`).version === wanted[name];
if (!Object.keys(wanted).every(isCurrent)) execSync("npm ci --no-audit --no-fund", { cwd: here, stdio: "inherit" });

const { ESLint } = await import("eslint");
const { isContradicted } = await import("./meant.mjs");
const parser = (await import("@typescript-eslint/parser")).default;
const js = (await import("@eslint/js")).default;
const typescript = (await import("@typescript-eslint/eslint-plugin")).default;
const plugin = (await import("eslint-plugin-roblox-ts")).default;
const unusedImports = (await import("eslint-plugin-unused-imports")).default;
const importSort = (await import("eslint-plugin-simple-import-sort")).default;
const reactHooks = (await import("eslint-plugin-react-hooks")).default;

// What the project generator sets up. A rule keeps the place where it was first named, as in ESLint.
const presets = new Map();
for (const { rules = {} } of [js.configs.recommended, ...typescript.configs["flat/recommended"], plugin.configs.recommended]) {
	for (const [name, level] of Object.entries(rules)) {
		if (!["off", "warn", "error"].includes(level)) throw new Error(`${name} has options in a preset, which packages/lint/src/presets.blood cannot hold yet`);
		presets.set(name, level);
	}
}
fs.writeFileSync(path.join(here, "../../../packages/lint/src/presets.blood"), `namespace lint

// Written by tests/reference/eslint/refresh.mjs. Do not edit.

/// The rules of \`eslint:recommended\` ${wanted["@eslint/js"]}, of typescript-eslint's \`recommended\` ${wanted["@typescript-eslint/eslint-plugin"]} and of the
/// \`recommended\` of eslint-plugin-roblox-ts ${wanted["eslint-plugin-roblox-ts"]}, with the level they have after all three, in the
/// order ESLint asks them. Not all of them are here.
const PRESETS: [(str, Level); ${presets.size}] = [
${[...presets].map(([name, level]) => `    ("${name}", .${level[0].toUpperCase()}${level.slice(1)})`).join(",\n")}
]
`);

const only = process.argv.slice(2);
const isFixture = f => /\.tsx?$/.test(f) && !/\.fixed\.tsx?$/.test(f) && (only.length === 0 || only.includes(f.replace(/\.tsx?$/, "")));
const fixtures = fs.readdirSync(golden).filter(isFixture).sort();

const src = path.join(here, "src");
fs.rmSync(src, { recursive: true, force: true });
fs.mkdirSync(src);

/** The parts of a list with commas between them. Commas inside brackets and quotes belong to a part. */
const partsOf = list => {
	const parts = [""];
	let depth = 0;
	let quoted = false;
	for (const c of list) {
		if (c === '"') quoted = !quoted;
		if (!quoted && "[{".includes(c)) depth++;
		if (!quoted && "]}".includes(c)) depth--;
		if (c === "," && depth === 0 && !quoted) parts.push("");
		else parts[parts.length - 1] += c;
	}
	return parts.map(part => part.trim());
};

/** The rules a fixture asks for, as ESLint's settings have them. */
const rulesOf = (name, text) => {
	const first = text.split("\n")[0].match(/^\/\/ rules: (.*)$/);
	return Object.fromEntries((first ? partsOf(first[1]) : [`roblox-ts/${name}`]).map(part => {
		const [, rule, options] = part.match(/^(\S+)\s*(.*)$/);
		return [rule, ["error", ...(options ? JSON.parse(options) : [])]];
	}));
};

const linter = (rules, fix, unused) => new ESLint({
	cwd: here,
	overrideConfigFile: true,
	fix,
	overrideConfig: [{
		files: ["**/*.ts", "**/*.tsx"],
		languageOptions: {
			parser,
			parserOptions: { ecmaVersion: 2018, jsx: true, projectService: { allowDefaultProject: ["*.ts"], defaultProject: "./tsconfig.json" }, tsconfigRootDir: here },
		},
		linterOptions: { reportUnusedDisableDirectives: unused },
		plugins: { "@typescript-eslint": typescript, "roblox-ts": plugin, "unused-imports": unusedImports, "simple-import-sort": importSort, "react-hooks": reactHooks },
		rules,
	}],
});

/** `LINE:COL` of a UTF-16 offset. */
const placeOf = (text, at) => {
	const before = text.slice(0, at).split("\n");
	return `${before.length}:${before[before.length - 1].length + 1}`;
};

for (const f of fixtures) {
	const name = f.replace(/\.tsx?$/, "");
	const ext = path.extname(f);
	const text = fs.readFileSync(path.join(golden, f), "utf8");
	const file = path.join(src, f);
	fs.writeFileSync(file, text);
	const rules = rulesOf(name, text);
	const unused = /^(\/\/.*\r?\n)*\/\/ unused comments: /.test(text) ? "warn" : "off";
	const [plain] = await linter(rules, false, unused).lintFiles([file]);
	const [fixed] = await linter(rules, true, unused).lintFiles([file]);
	const all = [...plain.messages, ...plain.suppressedMessages];
	// Comments may name rules of other plugins, which only this ESLint does not have.
	const lines = plain.messages.filter(m => !m.message.startsWith("Definition for rule ") && !isContradicted(m, all)).map(m => {
		const rule = m.ruleId ?? "eslint";
		let line = `${m.line}:${m.column}-${m.endLine ?? m.line}:${m.endColumn ?? m.column} ${m.severity === 2 ? "error" : "warning"} ${rule} ${m.message.replaceAll(here + path.sep, "").replaceAll("\n", "⏎")}`;
		if (m.fix) line += ` => ${placeOf(text, m.fix.range[0])}-${placeOf(text, m.fix.range[1])} ${JSON.stringify(m.fix.text)}`;
		return line;
	});
	fs.writeFileSync(path.join(golden, `${name}.txt`), lines.map(l => `${l}\n`).join(""));
	const out = path.join(golden, `${name}.fixed${ext}`);
	if (fixed.output !== undefined && fixed.output !== text) fs.writeFileSync(out, fixed.output);
	else fs.rmSync(out, { force: true });
	console.log(`${name}: ${lines.length} problem${lines.length === 1 ? "" : "s"}${fixed.output !== undefined && fixed.output !== text ? ", fixed" : ""}`);
}
fs.rmSync(src, { recursive: true, force: true });
