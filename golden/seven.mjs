// node golden/seven.mjs [--save] [--quick] [--jobs=N] [NAME...]
// How would the expected files be, if TypeScript 7.1.2 judged? Bloodmoon is not asked: the fixtures and the refused cases, as they
// are, against the judge to come (`oracle-7/`). The errors are those of 7.1.2. The Luau, and what roblox-ts itself refuses, are of
// stock roblox-ts on TypeScript 6.0.3 with the order of 7.1.2, which goes past the errors that 7.1.2 does not have.
//
//   --save   writes `golden/pending-7.txt`: how many by kind, and each one that comes out otherwise. Nobody writes there by hand,
//            and no pull request brings it along: it goes by itself, or all of them would collide.
//   --quick  only what is known of the refused cases, and the others are counted apart. Each is a program of its own, which takes
//            some ten minutes for all; what was said is kept in `oracle/seven/`.
//   --jobs=N how many of 7.1.2 at once, 4 if not said
//   NAME     only these fixtures and files of cases, with both answers for each that differs
//
// Needs oracle/setup.mjs and oracle-7/setup.mjs. Ends with 0 whatever differs: until the pin moves, the expected files are right.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { createInterface } from "node:readline";
import { diagnose } from "../oracle/diagnose.mjs";

const here = import.meta.dirname;
const root = path.dirname(here);
const oracle = path.join(root, "oracle");
const work = path.join(oracle, "seven");
const args = process.argv.slice(2);
const read = file => fs.readFileSync(file, "utf8");
const json = file => JSON.parse(read(file));

// roblox-ts's part of some cases, in a process of its own that runs with `stock.cjs`.
const list = args.find(a => a.startsWith("--stock="))?.slice(8);
if (list) {
	fs.writeFileSync(list, JSON.stringify(diagnose(json(list))));
	process.exit(0);
}

const jobs = +(args.find(a => a.startsWith("--jobs="))?.slice(7) ?? 4);
const saving = args.includes("--save");
const quick = args.includes("--quick");
const only = args.filter(a => !a.startsWith("--"));
if (saving && (quick || only.length > 0)) throw new Error("--save takes everything");
const isSource = f => /(?<!\.d)\.tsx?$/.test(f) && (only.length === 0 || only.includes(path.parse(f).name));
fs.mkdirSync(work, { recursive: true });

/** Runs a script of Node with stock roblox-ts on 6.0.3. `past` has the errors of 7.1.2 for each file. */
const onSix = (past, command) => {
	const known = path.join(work, "past.json");
	fs.writeFileSync(known, JSON.stringify(past));
	return spawnSync(process.execPath, ["--require", path.join(root, "oracle-7/stock.cjs"), ...command], {
		cwd: oracle, encoding: "utf8", maxBuffer: 1 << 28, env: { ...process.env, PAST: known, NO_COLOR: "1" },
	});
};

/// Where a line ends for TypeScript.
const BREAK = /\r\n|[\n\r\u2028\u2029]/g;
const flat = text => text.replace(/\s+/g, " ").trim();

/** What 7.1.2 says of `texts`, `{ NAME: [{ start, code, text }] }`: of one program, or with `--each` of a program for each. They are put in the folder `at`. */
async function bySeven(texts, at, ...how) {
	const dir = path.join(work, at);
	fs.rmSync(dir, { recursive: true, force: true });
	fs.mkdirSync(dir);
	for (const name in texts) fs.writeFileSync(path.join(dir, name), texts[name]);
	const config = path.join(dir, "tsconfig.json");
	fs.writeFileSync(config, JSON.stringify({ extends: "../../tsconfig.json", compilerOptions: { rootDir: ".", outDir: "out" }, include: ["."] }));
	const said = Object.fromEntries(Object.keys(texts).map(n => [n, []]));
	const starts = {};
	const run = spawn(process.execPath, [path.join(root, "oracle-7/types.mjs"), "--errors", ...how, config], { stdio: ["ignore", "pipe", "pipe"] });
	let wrong = "";
	run.stderr.setEncoding("utf8").on("data", text => (wrong += text));
	const status = new Promise((done, failed) => run.on("error", failed).on("close", done));
	for await (const line of createInterface({ input: run.stdout })) {
		const [, name, row, column, code, text] = /^([^:]+):(\d+):(\d+) error (TS\d+|crash): (.*)$/.exec(line) ?? [];
		if (!name) continue;
		starts[name] ??= [0, ...[...texts[name].matchAll(BREAK)].map(m => m.index + m[0].length)];
		said[name].push({ start: starts[name][row - 1] + (column - 1), code, text: flat(text) });
	}
	if ((await status) !== 0) throw new Error(`oracle-7/types.mjs stopped: ${wrong}`);
	fs.rmSync(dir, { recursive: true, force: true });
	return said;
}

const KINDS = {
	same: "the same",
	order: "refused in the same words, in another order",
	text: "refused in other words",
	place: "refused elsewhere, or for another reason",
	taken: "refused by 5.9.3, taken by 7.1.2",
	refused: "taken by 5.9.3, refused by 7.1.2",
	luau: "other Luau",
	unknown: "nobody was asked: without --quick they are",
};
const words = text => (text.match(/"(?:[^"\\]|\\.)*"|[\w$]+|[^\s\w]/g) ?? []).sort().join(" ");
/** What an answer of 7.1.2, `then`, is to the expected one, `now`. */
const kindOf = (now, then) => {
	const lines = (errors, of) => [...new Set(errors.map(e => `${e.start} ${e.code}${of ? ` ${of(e.text)}` : ""}`))].sort().join("\n");
	const same = of => lines(now, of) === lines(then, of);
	if (same(t => t)) return "same";
	if (now.length === 0 || then.length === 0) return now.length === 0 ? "refused" : "taken";
	return !same() ? "place" : same(words) ? "order" : "text";
};
const found = Object.fromEntries(Object.keys(KINDS).map(k => [k, []]));
const show = (id, what, answers) => {
	if (only.length === 0) return;
	console.log(`${id}: ${what}`);
	for (const [who, lines] of Object.entries(answers)) for (const l of lines) console.log(`    ${who} ${l}`);
};
const told = errors => (errors.length > 0 ? errors.map(e => `${e.start} ${e.code} ${e.text}`) : ["ok"]);

// The fixtures, which are one project.
const src = path.join(oracle, "src");
const fixtures = fs.readdirSync(here).filter(isSource);
if (fixtures.length > 0) {
	const errors = await bySeven(Object.fromEntries(fixtures.map(f => [f, read(path.join(here, f))])), "fixtures");
	fs.rmSync(src, { recursive: true, force: true });
	fs.mkdirSync(src, { recursive: true });
	const past = Object.fromEntries(fixtures.map(f => [`src/${f}`, errors[f].map(e => `${e.code}:${e.start}`)]));
	const taken = fixtures.filter(f => errors[f].length === 0);
	for (const f of taken) {
		fs.copyFileSync(path.join(here, f), path.join(src, f));
		fs.rmSync(path.join(oracle, "out", `${path.parse(f).name}.luau`), { force: true });
	}
	const run = onSix(past, [path.join(oracle, "node_modules/roblox-ts/out/CLI/cli.js")]);
	for (const f of fixtures) {
		const { name } = path.parse(f);
		const [now, then] = [path.join(here, `${name}.luau`), path.join(oracle, "out", `${name}.luau`)];
		if (errors[f].length > 0) {
			found.refused.push(f);
			show(f, KINDS.refused, { "7.1.2": told(errors[f]) });
			continue;
		}
		if (!fs.existsSync(then)) throw new Error(`stock roblox-ts on 6.0.3 wrote no ${name}.luau: ${run.stdout}${run.stderr}`);
		const [a, b] = [now, then].map(p => read(p).replaceAll("\r\n", "\n").split("\n"));
		const at = Math.max(a.findIndex((l, i) => l !== b[i]), b.length > a.length ? 0 : -1);
		found[at < 0 ? "same" : "luau"].push(f);
		if (at >= 0) show(f, KINDS.luau, { "5.9.3": a.slice(at, at + 5), "7.1.2": b.slice(at, at + 5) });
	}
	for (const f of taken) fs.rmSync(path.join(src, f));
}

// The refused cases, each alone. The format is described in golden_tests.blood.
const cases = {};
for (const f of fs.readdirSync(path.join(here, "refused")).filter(isSource)) {
	const { name, ext } = path.parse(f);
	const text = read(path.join(here, "refused", f)).replaceAll("\r\n", "\n");
	const cut = text.indexOf("// ---\n");
	const now = read(path.join(here, "refused", `${name}.txt`)).trimEnd().split(/\r?\n/);
	text.slice(cut + 7).trimEnd().split("\n").forEach((line, i) => {
		cases[`${name}_${i}${ext}`] = {
			id: `refused/${f}: ${line}`,
			text: `${text.slice(0, cut)}${line.replace(/ \/\/ (missed|differs|wording): .*$/, "").replaceAll("⏎", "\n")}\n`,
			now: now[i] === "ok" ? [] : now[i].split("\t").map(e => {
				const [, start, code, said] = /^(?:(\d+)\+\d+ )?(\S+) ?(.*)$/.exec(e);
				return { start: start ? cut + +start - 1 : 0, code, text: flat(said.replaceAll("\\n", "\n")) };
			}),
		};
	});
}
// What was said is kept, by all that decides it.
const kept = path.join(work, "kept.json");
const known = fs.existsSync(kept) ? json(kept) : {};
const keyed = files => {
	const readers = files.map(f => read(path.join(root, f))).join("\0");
	return n => createHash("sha1").update(`${readers}\0${path.extname(n)}\0${cases[n].text}`).digest("hex");
};
const seventh = keyed(["oracle/package.json", "oracle/tsconfig.json", "oracle-7/package.json", "oracle-7/types.mjs", "oracle-7/settings.mjs", "oracle-7/library.mjs"]);
const sixth = keyed(["oracle/package.json", "oracle/tsconfig.json", "oracle/diagnose.mjs", "oracle-7/package.json", "oracle-7/stock.cjs", "oracle-7/six.cjs", "oracle-7/library.mjs"]);
/** Asks `about` of what is not known, some at a time: `jobs` askers beside each other. */
const ask = async (who, names, key, jobs, about) => {
	const fresh = names.filter(n => !known[key(n)]);
	let [from, done] = [0, 0];
	await Promise.all(Array.from({ length: jobs }, async (_, job) => {
		while (from < fresh.length) {
			const part = fresh.slice(from, (from += PART));
			const said = await about(Object.fromEntries(part.map(n => [n, cases[n].text])), job);
			for (const n of part) known[key(n)] = said[n].map(({ start, code, text }) => ({ start, code, text: flat(text) }));
			done += part.length;
			fs.writeFileSync(kept, JSON.stringify(known));
			console.error(`${who}: ${done} of ${fresh.length}`);
		}
	}));
};
/** How many files one process reads: its memory only grows. */
const PART = 250;
if (!quick) await ask("7.1.2", Object.keys(cases), seventh, jobs, (texts, job) => bySeven(texts, `cases${job}`, "--each"));
// What roblox-ts refuses only shows in a program without type errors. Its folder is one, so there is one asker.
if (!quick) await ask("roblox-ts", Object.keys(cases).filter(n => known[seventh(n)].length === 0), sixth, 1, texts => {
	const file = path.join(work, "cases.json");
	fs.writeFileSync(file, JSON.stringify(texts));
	const run = onSix(Object.fromEntries(Object.keys(texts).map(n => [`src/${n}`, []])), [import.meta.filename, `--stock=${file}`]);
	if (run.status !== 0) throw new Error(`stock roblox-ts stopped: ${run.stderr}`);
	return json(file);
});
for (const [n, c] of Object.entries(cases)) {
	const seven = known[seventh(n)];
	const then = seven?.length ? seven : seven && known[sixth(n)];
	const kind = then ? kindOf(c.now, then) : "unknown";
	found[kind].push(c.id);
	if (kind !== "same" && kind !== "unknown") show(c.id, KINDS[kind], { "5.9.3": told(c.now), "7.1.2": told(then) });
}

const counts = Object.keys(KINDS).filter(k => k !== "unknown" || found[k].length > 0).map(k => {
	const inCases = found[k].filter(id => id.startsWith("refused/")).length;
	return `${String(found[k].length - inCases).padStart(8)} ${String(inCases).padStart(8)}  ${KINDS[k]}`;
});
const table = [`${"fixtures".padStart(8)} ${"cases".padStart(8)}`, ...counts].join("\n");
console.log(table);
if (saving) {
	const lists = Object.keys(KINDS).filter(k => k !== "same" && found[k].length > 0).map(k => `\n== ${KINDS[k]}\n${found[k].join("\n")}\n`);
	fs.writeFileSync(path.join(here, "pending-7.txt"), `What comes out otherwise once TypeScript 7.1.2 judges. Written by golden/seven.mjs --save.\n\n${table}\n${lists.join("")}`);
}
