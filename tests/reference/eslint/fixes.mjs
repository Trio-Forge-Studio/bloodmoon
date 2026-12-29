// node tests/reference/eslint/fixes.mjs [NAME...] [--no-build] [--exe=PATH] [--other] [--rules a,b] [--not=NAME,...]
// Does `bloodmoon lint --fix` ever break code? Builds the public projects of `tests/fixtures/public.json`, lets
// `--fix` repair them with every rule on, and builds them again. For each project it says
//   - which errors the second build has that the first had not: always a mistake of ours,
//   - in which files `--fix` took its fixes back because they would have brought an error: a mistake as well,
//   - which Luau files are another, comments and blank lines aside: some rules mean to change it,
//   - whether a second `--fix` still changes something: it never should.
// Where one of these is so, it asks each rule that repaired something alone, and names those that did it.
// `--other` takes the other choice of the rules that have one, `--rules` only those named, `--not` leaves
// projects out.
//
// The projects are those that `node tests/scripts/public.mjs` has fetched into `tests/reference/roblox-ts/.public`. It works on copies in
// `tests/reference/roblox-ts/fixed`, which git ignores, and takes each away again. What stays there is `REPOSITORY.diff`: the
// new errors, and what changed in the TypeScript and in the Luau, rule by rule.
// It ends with 1 when there is a new error, when fixes were taken back, or when a second `--fix` changed something.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const here = import.meta.dirname;
const root = path.join(here, "../../..");
const args = process.argv.slice(2).flatMap(a => (/^--\w+=/.test(a) ? [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)] : [a]));
const option = name => {
	const at = args.indexOf(`--${name}`);
	return at < 0 ? undefined : args.splice(at, 2)[1];
};
const asked = option("rules")?.split(",");
const given = option("exe");
const not = option("not")?.toLowerCase().split(",") ?? [];
const names = args.filter(a => !a.startsWith("--")).map(a => a.toLowerCase());
const exe = path.resolve(given ?? path.join(root, process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon"));
if (!args.includes("--no-build") && !given) execFileSync("blood", ["build", "bloodmoon.main", "-o", exe], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

/** The rules Bloodmoon has, as its code names them. */
const known = fs.readdirSync(path.join(root, "packages/lint/src"), { recursive: true }).filter(f => f.endsWith(".blood"))
	.flatMap(f => [...fs.readFileSync(path.join(root, "packages/lint/src", f), "utf8").matchAll(/(?:About \{\s*name: |about_unused\()"([^"]+)"/g)].map(m => m[1]));
const chosen = asked?.map(name => {
	const rule = [name, `roblox-ts/${name}`, `@typescript-eslint/${name}`].find(n => known.includes(n));
	if (!rule) throw new Error(`Bloodmoon has no rule ${name}`);
	return rule;
}) ?? known;
/** What the rules need to repair something, or to repair it the other way. `fixToUnknown` is not here: it
 * leaves errors, and says so. */
const options = args.includes("--other") ? {
	"@typescript-eslint/array-type": [{ default: "generic", readonly: "generic" }],
	"@typescript-eslint/consistent-type-imports": [{ fixStyle: "inline-type-imports" }],
	"@typescript-eslint/explicit-member-accessibility": [{ accessibility: "no-public" }],
	"@typescript-eslint/return-await": ["always"],
	"curly": ["multi-or-nest", "consistent"],
	"no-else-return": [{ allowElseIf: false }],
	"no-extra-boolean-cast": [{ enforceForInnerExpressions: true }],
	"prefer-const": [{ destructuring: "all" }],
	"roblox-ts/prefer-get-players": [{ validateType: true }],
} : {
	"@typescript-eslint/explicit-member-accessibility": [{ accessibility: "no-public" }],
};
const settings = rules => JSON.stringify({ lint: {
	recommended: false,
	rules: Object.fromEntries(rules.filter(r => r !== "eslint").map(r => [r, ["error", ...options[r] ?? []]])),
	reportUnusedDisableDirectives: rules.includes("eslint") ? "error" : "off",
} });

const slashes = file => file.replaceAll("\\", "/");
const store = fs.realpathSync.native(path.join(root, "tests/reference/roblox-ts/.public"));
const shelf = path.join(root, "tests/reference/roblox-ts/fixed");
fs.mkdirSync(shelf, { recursive: true });

/** By path, the text of the files of `dir` whose name `is` takes. */
const texts = (dir, is) => new Map((fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true, recursive: true }) : [])
	.filter(e => e.isFile() && is.test(e.name))
	.map(e => path.join(e.parentPath, e.name))
	.filter(f => !slashes(path.relative(dir, f)).includes("node_modules/"))
	.map(f => [f, fs.readFileSync(f, "utf8")]));
const put = files => { for (const [f, text] of files) if (fs.readFileSync(f, "utf8") !== text) fs.writeFileSync(f, text); };
const changed = (before, after) => [...new Set([...before.keys(), ...after.keys()])].filter(f => before.get(f) !== after.get(f));

/** Luau without its comments and blank lines, and without what differs from build to build. */
const bare = text => text
	.replace(/--\[(=*)\[[\s\S]*?\]\1\]|--[^\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\[(=*)\[[\s\S]*?\]\2\]/g, m => (m.startsWith("--") ? "" : m))
	.replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b|\b20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:?\d\d)?|\b1[78]\d{8}\b/g, "<fresh>")
	.split("\n").map(l => l.trimEnd()).filter(l => l).join("\n");

/** The errors in `after` that `before` has not, wherever they stand now. */
const added = (before, after) => {
	const left = before.map(e => e.key);
	return after.filter(e => {
		const at = left.indexOf(e.key);
		if (at >= 0) left.splice(at, 1);
		return at < 0;
	});
};

/** What changed from one set of files to the other, without the lines around it. */
const difference = (dir, before, after) => changed(before, after).map(f => {
	const pair = [["before", before], ["after", after]].map(([name, files]) => {
		const file = path.join(shelf, `.${name}`);
		fs.writeFileSync(file, `${files.get(f) ?? ""}\n`);
		return file;
	});
	const shown = spawnSync("git", ["diff", "--no-index", "--no-color", "-U0", ...pair], { encoding: "utf8", maxBuffer: 1 << 28 }).stdout;
	for (const p of pair) fs.rmSync(p);
	return `${slashes(path.relative(dir, f))}\n${shown.split("\n").slice(4).join("\n")}`;
}).join("\n");

const run = (command, cwd) => {
	const done = spawnSync(exe, command, { cwd, encoding: "utf8", timeout: 300_000, maxBuffer: 1 << 28 });
	if (done.error) throw done.error;
	return done;
};

/** Everything about one project. */
const judge = p => {
	const top = path.join(shelf, p.repo.replace("/", "."));
	fs.rmSync(top, { recursive: true, force: true });
	fs.cpSync(path.join(store, p.repo.replace("/", ".")), top, { recursive: true, verbatimSymlinks: true });
	try {
		const home = path.join(top, p.dir ?? "");
		const config = path.join(home, p.config ?? "tsconfig.json");
		const dir = path.dirname(config);
		const out = path.join(dir, fs.readFileSync(config, "utf8").match(/"outDir"\s*:\s*"([^"]+)"/)?.[1] ?? "out");
		const build = () => {
			for (const o of [out, path.join(dir, "include")]) fs.rmSync(o, { recursive: true, force: true });
			for (const f of texts(dir, /\.tsbuildinfo$/).keys()) fs.rmSync(f);
			const done = run(["-p", config, "--json"], home);
			let errors;
			try {
				// It prints nothing when it has nothing to tell.
				errors = done.status === 0 && !done.stdout.trim() ? [] : JSON.parse(done.stdout);
			} catch {
				throw new Error(`the build ended with ${done.status ?? done.signal}: ${`${done.stderr}${done.stdout}`.trim().split("\n").slice(0, 3).join(" ")}`);
			}
			const place = e => slashes(path.relative(top, path.resolve(home, e.path)));
			// The members of a union may be told in another order, and symbols have a number that changes.
			const words = text => text.replace(/\.\d+\]/g, "]").split(/\W+/).sort().join(" ");
			errors = errors.map(e => ({ key: `${place(e)} ${e.code} ${words(e.message)}`, shown: `${place(e)}:${e.start.line}:${e.start.column} ${e.code}: ${e.message.replaceAll("\n", "⏎")}` }));
			return { ok: done.status === 0, errors, luau: new Map([...texts(out, /\.luau?$/)].map(([f, text]) => [f, bare(text)])) };
		};
		const lint = (rules, ...more) => {
			fs.writeFileSync(path.join(dir, "bloodmoon.json"), settings(rules));
			const done = run(["lint", "--json", "-p", config, ...more], home);
			fs.rmSync(path.join(dir, "bloodmoon.json"));
			if (done.status !== 0 && done.status !== 1) throw new Error(`bloodmoon lint ended with ${done.status ?? done.signal}: ${`${done.stderr}`.trim().split("\n")[0]}`);
			const times = new Map();
			for (const f of JSON.parse(done.stdout)) times.set(f.code, (times.get(f.code) ?? 0) + 1);
			// `--fix` takes back what would bring an error of types. That is a mistake of a rule too, only a hidden one.
			const back = done.stderr.split("\n").filter(l => l.includes("the fixes in this file were taken back"));
			return { times, back };
		};
		for (const o of [out, path.join(dir, "include")]) fs.rmSync(o, { recursive: true, force: true });
		const source = texts(top, /\.[cm]?tsx?$/);
		const first = build();
		// Some transformers make up names at random. Then its Luau says nothing.
		const steady = !first.ok || changed(first.luau, build().luau).length === 0;
		const found = lint([...chosen, "eslint"]).times;
		/** What `--fix` with `rules` does to the project, which is as it was before and after this. */
		const repair = rules => {
			const { times: left, back } = lint(rules, "--fix");
			const now = texts(top, /\.[cm]?tsx?$/);
			for (const f of texts(out, /\.d\.ts$/).keys()) { now.delete(f); source.delete(f); }
			lint(rules, "--fix");
			const again = changed(now, texts(top, /\.[cm]?tsx?$/)).filter(f => source.has(f));
			const last = build();
			const luau = first.ok && last.ok && steady ? changed(first.luau, last.luau) : [];
			put(source);
			return { rules, left, now, files: changed(source, now).length, errors: added(first.errors, last.errors), back, last, luau, again };
		};
		const all = repair([...chosen, "eslint"]);
		const gone = [...found].map(([rule, times]) => [rule, times - (all.left.get(rule) ?? 0)]).filter(([, times]) => times > 0).sort((a, b) => b[1] - a[1]);
		const r = { ok: first.ok, before: first.errors.length, steady, files: all.files, gone, errors: all.errors, back: all.back, luau: all.luau, again: all.again, each: [], text: "" };
		const say = one => {
			const what = one.rules.length === 1 ? one.rules[0] : "every rule";
			let text = `######## ${what}\n`;
			if (one.errors.length) text += `== new errors\n${one.errors.map(e => e.shown).join("\n")}\n`;
			if (one.back.length) text += `== taken back\n${one.back.join("\n")}\n`;
			if (one.again.length) text += `== a second --fix changes ${one.again.map(f => slashes(path.relative(top, f))).join(", ")}\n`;
			if (one.luau.length) text += `== Luau\n${difference(out, first.luau, one.last.luau)}\n`;
			return `${text}== TypeScript\n${difference(top, source, one.now)}\n`;
		};
		r.text = say(all);
		if (r.errors.length || r.back.length || r.luau.length || r.again.length) {
			// Where fixes were taken back the problems are still there, so every rule that found something is tried.
			for (const rule of r.back.length ? [...found.keys()].filter(f => chosen.includes(f)) : gone.map(([rule]) => rule)) {
				const one = repair([rule]);
				if (!one.errors.length && !one.back.length && !one.luau.length && !one.again.length) continue;
				r.each.push({ rule, errors: one.errors.length, back: one.back.length, luau: one.luau.length, again: one.again.length });
				r.text += say(one);
			}
		}
		return r;
	} finally {
		fs.rmSync(top, { recursive: true, force: true });
	}
};

const total = { projects: 0, builds: 0, files: 0, errors: 0, back: 0, luau: 0, again: 0 };
const gone = new Map();
const guilty = new Map();
for (const p of JSON.parse(fs.readFileSync(path.join(root, "tests/fixtures/public.json"), "utf8"))) {
	if (names.length && !names.some(n => p.repo.toLowerCase().includes(n)) || not.includes(p.repo.toLowerCase())) continue;
	if (!fs.existsSync(path.join(store, p.repo.replace("/", "."), ".fetched"))) {
		console.log(`not on disk  ${p.repo}: node tests/scripts/public.mjs ${p.repo} fetches it`);
		continue;
	}
	try {
		const r = judge(p);
		total.projects++;
		if (r.ok) total.builds++;
		total.files += r.files;
		for (const what of ["errors", "back", "luau", "again"]) if (r[what].length) total[what]++;
		for (const [rule, times] of r.gone) gone.set(rule, (gone.get(rule) ?? 0) + times);
		const is = r.errors.length || r.back.length ? "BROKEN" : r.again.length ? "NOT DONE" : r.luau.length ? "other Luau" : "fine";
		console.log(`${is.padEnd(12)} ${p.repo}: ${r.ok ? "it builds" : `${r.before} errors before`}${r.steady ? "" : ", its Luau is another each time"}, ${r.files} files changed, ${r.errors.length} new errors, ${r.back.length} files taken back, ${r.luau.length} other Luau files`);
		for (const e of r.errors) console.log(`  ${e.shown}`);
		for (const note of r.back) console.log(`  ${note}`);
		for (const e of r.each) {
			console.log(`  ${e.rule} alone: ${e.errors} new errors, ${e.back} files taken back, ${e.luau} other Luau files${e.again ? `, and a second --fix changes ${e.again} files` : ""}`);
			const sum = guilty.get(e.rule) ?? { errors: 0, back: 0, luau: 0, again: 0 };
			for (const what of ["errors", "back", "luau", "again"]) if (e[what]) sum[what]++;
			guilty.set(e.rule, sum);
		}
		fs.writeFileSync(path.join(shelf, `${p.repo.replace("/", ".")}.diff`), r.text);
	} catch (e) {
		console.log(`not run      ${p.repo}: ${String(e.message ?? e).split("\n")[0]}`);
	}
}
console.log(`\n${total.projects} projects, of which ${total.builds} build: ${total.files} files changed. New errors in ${total.errors}, fixes taken back in ${total.back}, other Luau in ${total.luau}, a second --fix changes something in ${total.again}`);
console.log("\nProblems that --fix took away:");
for (const [rule, times] of [...gone].sort((a, b) => b[1] - a[1])) {
	const g = guilty.get(rule);
	console.log(`${String(times).padStart(7)}  ${rule}${g ? `: alone, new errors in ${g.errors} projects, fixes taken back in ${g.back}, other Luau in ${g.luau}, not done in ${g.again}` : ""}`);
}
process.exitCode = total.errors || total.back || total.again ? 1 : 0;
