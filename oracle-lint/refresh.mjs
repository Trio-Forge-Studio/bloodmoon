// node oracle-lint/refresh.mjs [NAME...]
// Rewrites what the real ESLint and eslint-plugin-roblox-ts say of each fixture of golden/lint,
// which `lint/golden_tests.blood` holds `bloodmoon lint` to. NAMEs leave the other fixtures alone.
//
// A fixture `golden/lint/NAME.ts` (or `.tsx`) is linted with one rule, `roblox-ts/NAME`, unless its
// first line names others: `// rules: roblox-ts/no-null, roblox-ts/lua-truthiness`. Every rule is an
// error there. After that line, `// fixes differ: WHY` says that ours are not the plugin's fixes there: only
// the problems are compared. Two files are written beside it:
//   NAME.txt       one line for each problem: `LINE:COL-LINE:COL SEVERITY RULE MESSAGE`, and when it
//                  has a fix ` => LINE:COL-LINE:COL "TEXT"`, its place and its text, in the source.
//   NAME.fixed.ts  what `eslint --fix` leaves of the file, only when that is another text.
// Places count lines and UTF-16 units from 1, as ESLint shows them.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const here = import.meta.dirname;
const golden = path.join(here, "../golden/lint");
const json = file => JSON.parse(fs.readFileSync(path.join(here, file), "utf8"));
const wanted = json("package.json").dependencies;
const isCurrent = name => fs.existsSync(path.join(here, "node_modules", name, "package.json")) && json(`node_modules/${name}/package.json`).version === wanted[name];
if (!Object.keys(wanted).every(isCurrent)) execSync("npm ci --no-audit --no-fund", { cwd: here, stdio: "inherit" });

const { ESLint } = await import("eslint");
const parser = (await import("@typescript-eslint/parser")).default;
const plugin = (await import("eslint-plugin-roblox-ts")).default;

const only = process.argv.slice(2);
const isFixture = f => /\.tsx?$/.test(f) && !/\.fixed\.tsx?$/.test(f) && (only.length === 0 || only.includes(f.replace(/\.tsx?$/, "")));
const fixtures = fs.readdirSync(golden).filter(isFixture).sort();

const src = path.join(here, "src");
fs.rmSync(src, { recursive: true, force: true });
fs.mkdirSync(src);

/** The rules a fixture asks for. */
const rulesOf = (name, text) => {
	const first = text.split("\n")[0].match(/^\/\/ rules: (.*)$/);
	return first ? first[1].split(",").map(r => r.trim()) : [`roblox-ts/${name}`];
};

const linter = (rules, fix) => new ESLint({
	cwd: here,
	overrideConfigFile: true,
	fix,
	overrideConfig: [{
		files: ["**/*.ts", "**/*.tsx"],
		languageOptions: {
			parser,
			parserOptions: { ecmaVersion: 2018, jsx: true, projectService: { allowDefaultProject: ["*.ts"], defaultProject: "./tsconfig.json" }, tsconfigRootDir: here },
		},
		linterOptions: { reportUnusedDisableDirectives: "off" },
		plugins: { "roblox-ts": plugin },
		rules: Object.fromEntries(rules.map(r => [r, "error"])),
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
	const [plain] = await linter(rules, false).lintFiles([file]);
	const [fixed] = await linter(rules, true).lintFiles([file]);
	// Comments may name rules of other plugins, which only this ESLint does not have.
	const lines = plain.messages.filter(m => !m.message.startsWith("Definition for rule ")).map(m => {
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
