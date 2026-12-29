// node tests/reference/eslint/public.mjs [NAME...] [--rules a,b] [--no-build] [--exe=PATH]
// Lints the public projects that `tests/fixtures/public.json` lists with the real ESLint and with
// `bloodmoon lint`, and prints each problem that only one of the two sees: same rule, place and text.
// Fixes are not compared. With NAMEs, only the projects whose repository has one of them.
//
// The projects are those that `node tests/scripts/public.mjs` has fetched into `tests/reference/roblox-ts/.public`. One that is not
// there is told of. The rules are all that Bloodmoon has, or those of `--rules`, each an error and
// without options; `lua-truthiness` stands for `roblox-ts/lua-truthiness` when no rule has that name.
// Problems that ours leaves out on purpose are only counted, as "meant": some of `react-hooks/rules-of-hooks`, and what
// `meant.mjs` tells.
// It ends with 1 when something differs. While it runs, `tests/reference/roblox-ts/.public/bloodmoon.json` has the settings
// for Bloodmoon, so run one at a time.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, execSync, spawnSync } from "node:child_process";

const here = import.meta.dirname;
const root = path.join(here, "../../..");
if (!fs.existsSync(path.join(here, "node_modules"))) execSync("npm ci --no-audit --no-fund", { cwd: here, stdio: "inherit" });
const { Linter } = await import("eslint");
const { isContradicted } = await import("./meant.mjs");
const parser = await import("@typescript-eslint/parser");
const typescript = (await import("@typescript-eslint/eslint-plugin")).default;
const plugin = (await import("eslint-plugin-roblox-ts")).default;
const unusedImports = (await import("eslint-plugin-unused-imports")).default;
const importSort = (await import("eslint-plugin-simple-import-sort")).default;
const reactHooks = (await import("eslint-plugin-react-hooks")).default;

const args = process.argv.slice(2).flatMap(a => (/^--\w+=/.test(a) ? [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)] : [a]));
const option = name => {
	const at = args.indexOf(`--${name}`);
	return at < 0 ? undefined : args.splice(at, 2)[1];
};
const asked = option("rules")?.split(",");
const given = option("exe");
const names = args.filter(a => !a.startsWith("--")).map(a => a.toLowerCase());
const exe = path.resolve(given ?? path.join(root, process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon"));
if (!args.includes("--no-build") && !given) execFileSync("blood", ["build", "bloodmoon.main", "-o", exe], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

/** The rules Bloodmoon has, as its code names them, without its own, which ESLint does not have. */
const known = fs.readdirSync(path.join(root, "packages/lint/src"), { recursive: true }).filter(f => f.endsWith(".blood"))
	.flatMap(f => [...fs.readFileSync(path.join(root, "packages/lint/src", f), "utf8").matchAll(/(?:About \{\s*name: |about_unused\()"([^"]+)"/g)].map(m => m[1]))
	.filter(name => !name.startsWith("bloodmoon/"));
const chosen = asked?.map(name => {
	const rule = [name, `roblox-ts/${name}`, `@typescript-eslint/${name}`].find(n => known.includes(n));
	if (!rule) throw new Error(`Bloodmoon has no rule ${name}`);
	return rule;
}) ?? known;
const rules = Object.fromEntries(chosen.map(rule => [rule, "error"]));

const store = fs.realpathSync.native(path.join(root, "tests/reference/roblox-ts/.public"));
const settings = path.join(store, "bloodmoon.json");
fs.writeFileSync(settings, JSON.stringify({ lint: { recommended: false, rules, reportUnusedDisableDirectives: "off" } }));
process.on("exit", () => fs.rmSync(settings, { force: true }));

const slashes = file => file.replaceAll("\\", "/");
const line = (file, p) => `${file}:${p.line}:${p.column}-${p.endLine}:${p.endColumn} ${p.rule} ${p.text.replaceAll("\n", "⏎")}`;

/** The lines that `lua-truthiness` contradicts. */
const contradicted = new Set();

/** What ESLint says of each file of the project `config`: lines, or why it could not look. */
const byESLint = config => {
	contradicted.clear();
	const dir = path.dirname(config);
	const program = parser.createProgram(config, dir);
	const linter = new Linter({ cwd: dir });
	const found = new Map();
	for (const source of program.getSourceFiles()) {
		const file = slashes(path.relative(dir, source.fileName));
		if (file.startsWith("../") || path.isAbsolute(file) || file.includes("node_modules/") || !/\.[cm]?tsx?$/.test(file)) continue;
		try {
			const told = linter.verify(fs.readFileSync(source.fileName, "utf8"), [{
				files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
				languageOptions: { parser, parserOptions: { ecmaVersion: 2018, jsx: true, programs: [program] } },
				linterOptions: { reportUnusedDisableDirectives: "off" },
				plugins: { "@typescript-eslint": typescript, "roblox-ts": plugin, "unused-imports": unusedImports, "simple-import-sort": importSort, "react-hooks": reactHooks },
				rules,
			}], { filename: source.fileName });
			const fatal = told.find(m => m.fatal);
			const all = [...told, ...linter.getSuppressedMessages()];
			found.set(file, fatal ? fatal.message : told
				// Comments may name rules of plugins that only the project has.
				.filter(m => !m.message.startsWith("Definition for rule "))
				.map(m => {
					const own = line(file, { ...m, endLine: m.endLine ?? m.line, endColumn: m.endColumn ?? m.column, rule: m.ruleId ?? "eslint", text: m.message.replace('in your eslint.config file in the "rules" object', 'in the "rules" object of "lint" in your bloodmoon.json file') });
					if (isContradicted(m, all)) contradicted.add(own);
					return own;
				}));
		} catch (e) {
			found.set(file, String(e.message ?? e).split("\n")[0]);
		}
	}
	return found;
};

/** What Bloodmoon says of the project `config`, in the same form. */
const byBloodmoon = config => {
	const dir = path.dirname(config);
	const done = spawnSync(exe, ["lint", "--json", "-p", config], { cwd: dir, encoding: "utf8", timeout: 300_000, maxBuffer: 1 << 28 });
	if (done.status !== 0 && done.status !== 1) throw new Error(`bloodmoon lint ended with ${done.status ?? done.signal}: ${`${done.stderr}`.trim().split("\n")[0]}`);
	const found = new Map();
	for (const p of JSON.parse(done.stdout)) {
		const file = slashes(p.path);
		// ESLint keeps to the folder of the project, also where its settings take in more.
		if (file.startsWith("../") || path.isAbsolute(file)) continue;
		if (/^TS\d/.test(p.code)) found.set(file, `${p.code}: ${p.message}`);
		else if (!found.has(file)) found.set(file, []);
		const own = found.get(file);
		if (typeof own !== "string") own.push(line(file, { line: p.start.line, column: p.start.column, endLine: p.end.line, endColumn: p.end.column, rule: p.code, text: p.message }));
	}
	return found;
};

/** Whether only ESLint is meant to have the problem `l` of a file with this text: `docs/lint.md` says so. */
const isMeant = (file, text, l) => {
	if (contradicted.has(l)) return true;
	if (!l.includes(" react-hooks/rules-of-hooks ")) return false;
	// The React of Roblox has no such hook, so ours does not look at how it is used.
	if (/React Hook "useEffectEvent"(?:, and| can only be called at the top level of your component\.)/.test(l)) return true;
	const name = l.match(/ react-hooks\/rules-of-hooks React Hook "(\w+)/)?.[1];
	if (!name) return false;
	if (/\.story\.tsx?$/.test(file) && l.includes('is called in function "story"')) return true;
	return [...text.matchAll(/^import\s+([^;]*?)\s+from\s+["']@rbxts\/(?:fabric|matter|matter-hooks)["']/gm)].some(m => m[1].split(/\W+/).includes(name));
};

/** What differs in one file. */
const apart = (file, theirs, ours, textOf) => {
	const [failed, broken] = [typeof theirs === "string", typeof ours === "string"];
	if (failed && broken) return [];
	if (failed) return [`${file}: ESLint could not look: ${theirs}`];
	if (broken) return [`${file}: Bloodmoon did not look: ${ours}`];
	const left = [...ours];
	const missed = theirs.filter(l => {
		const at = left.indexOf(l);
		if (at >= 0) left.splice(at, 1);
		return at < 0;
	});
	const meant = missed.filter(l => isMeant(file, textOf(), l));
	total.meant += meant.length;
	if (!missed.length && !left.length && theirs.some((l, i) => l !== ours[i])) return [`${file}: the same problems in another order`];
	return [...missed.filter(l => !meant.includes(l)).map(l => `only ESLint:    ${l}`), ...left.map(l => `only Bloodmoon: ${l}`)];
};

const counts = new Map(chosen.map(rule => [rule, 0]));
const total = { projects: 0, same: 0, files: 0, problems: 0, unread: 0, differences: 0, meant: 0 };
for (const p of JSON.parse(fs.readFileSync(path.join(root, "tests/fixtures/public.json"), "utf8"))) {
	if (names.length && !names.some(n => p.repo.toLowerCase().includes(n))) continue;
	const top = path.join(store, p.repo.replace("/", "."));
	total.projects++;
	if (!fs.existsSync(path.join(top, ".fetched"))) {
		console.log(`not on disk  ${p.repo}: node tests/scripts/public.mjs ${p.repo} fetches it`);
		continue;
	}
	try {
		const config = path.join(top, p.dir ?? "", p.config ?? "tsconfig.json");
		let at = Date.now();
		const took = () => -at + (at = Date.now());
		const theirs = byESLint(config);
		const slow = took();
		const ours = byBloodmoon(config);
		const quick = took();
		const differences = [...new Set([...theirs.keys(), ...ours.keys()])].sort().flatMap(f => apart(f, theirs.get(f) ?? [], ours.get(f) ?? [], () => fs.readFileSync(path.join(path.dirname(config), f), "utf8")));
		const told = [...theirs.values()].filter(v => typeof v !== "string").flat();
		for (const l of told) for (const rule of chosen) if (l.includes(` ${rule} `)) counts.set(rule, counts.get(rule) + 1);
		total.files += theirs.size;
		total.problems += told.length;
		total.unread += [...theirs.values()].filter(v => typeof v === "string").length;
		total.differences += differences.length;
		if (!differences.length) total.same++;
		console.log(`${differences.length ? "DIFFERENT  " : "same       "}  ${p.repo}: ${theirs.size} files, ${told.length} problems, ${slow} ms and ${quick} ms`);
		for (const d of differences) console.log(`  ${d}`);
	} catch (e) {
		console.log(`not run      ${p.repo}: ${String(e.message ?? e).split("\n")[0]}`);
	}
}
console.log(`\n${total.same} of ${total.projects} projects are the same: ${total.files} files, ${total.problems} problems by ESLint, ${total.differences} differences, ${total.meant} more that are meant, ${total.unread} files that ESLint could not read`);
for (const [rule, times] of counts) console.log(`${String(times).padStart(7)}  ${rule}`);
process.exitCode = total.differences ? 1 : 0;
