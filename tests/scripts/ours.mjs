// The fixtures whose expected Luau is Bloodmoon's own and not stock roblox-ts's, with the reason: `ours.txt`.
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = path.join(import.meta.dirname, "../fixtures");

/** For Lune: without it, Lune makes native code of a script and of what that requires, which a game does only where it asks for it. */
export const interpreted = { ...process.env, LUNE_LUAU_JIT: "false" };

/** The reasons of a list, by file name: a line is `NAME.ts: why`, or a comment after `#`. */
export function reasons(file = path.join(here, "ours.txt")) {
	const out = new Map();
	for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
		if (line === "" || line.startsWith("#")) continue;
		const [, name, why] = /^(\S+): (\S.*)$/.exec(line) ?? [];
		if (!name) throw new Error(`${path.basename(file)}: a line has to be \`NAME.ts: why\`, not: ${line}`);
		if (out.has(name)) throw new Error(`${path.basename(file)} has ${name} twice`);
		out.set(name, why);
	}
	return out;
}

/** Where the Luau that stock roblox-ts makes of a listed fixture stands. */
export const stockOf = name => path.join(here, "stock", `${name}.luau`);

/** What stands there for a fixture that stock has no Luau of, as it refuses it or stops. Its line in `ours.txt` is `NAME.ts: alone: why`. */
export const NONE = "-- Stock roblox-ts makes no Luau of it.\n";
export const isAlone = (file, all = reasons()) => all.get(file)?.startsWith("alone: ") ?? false;

/**
 * What is wrong with the list itself, a line each: a fixture that is not there, one without stock's Luau
 * beside it, one that is stock's again, and Luau of stock for a fixture that is not listed.
 */
export function listed(all = reasons()) {
	const wrong = [];
	const names = new Set();
	for (const file of all.keys()) {
		const { name, ext } = path.parse(file);
		names.add(name);
		const own = path.join(here, `${name}.luau`);
		if (!/^\.tsx?$/.test(ext) || !fs.existsSync(path.join(here, file))) wrong.push(`tests/fixtures/ours.txt: there is no tests/fixtures/${file}`);
		else if (!fs.existsSync(own) || !fs.existsSync(stockOf(name))) wrong.push(`${file} lacks an expected file: run \`node tests/scripts/refresh.mjs ${name}\``);
		else if (fs.readFileSync(own, "utf8") === fs.readFileSync(stockOf(name), "utf8")) wrong.push(`${file} is what stock roblox-ts makes of it again: take it out of tests/fixtures/ours.txt, and run \`node tests/scripts/refresh.mjs ${name}\``);
	}
	const stock = path.join(here, "stock");
	for (const f of fs.existsSync(stock) ? fs.readdirSync(stock) : []) {
		if (!names.has(path.parse(f).name)) wrong.push(`tests/fixtures/stock/${f} is of no fixture in tests/fixtures/ours.txt`);
	}
	return wrong;
}

const TEMPORARY = /\b(_[A-Za-z]\w*?)(_\d+)?\b/g;

/** For each line the line at which the innermost function around it begins. */
function functionsOf(lines) {
	const open = [{ at: -1, indent: "none" }];
	return lines.map((line, i) => {
		const indent = /^\t*/.exec(line)[0];
		if (indent === open.at(-1).indent && /^end\b/.test(line.trim())) return open.pop().at;
		const { at } = open.at(-1);
		if (/\bfunction\b.*\)$/.test(line)) open.push({ at: i, indent });
		return at;
	});
}

/**
 * The lines of `ours` at which it differs from `stock`: the first of each run of lines that only one of them has. That
 * a variable is `_size_4` and not `_size_5`, because one before it is gone, is no difference, as long as in one function
 * each name of the one stands for one name of the other. In a line that differs anyway no name is compared: a run has
 * to come to it, and shows what it reads.
 */
export function places(stock, ours) {
	const texts = [stock, ours].map(text => text.split("\n"));
	const [a, b] = texts.map(lines => lines.map(line => line.replace(TEMPORARY, "$1")));
	const [inStock, inOurs] = texts.map(functionsOf);
	const names = new Map();
	const isOther = (i, j) => {
		const [theirs, own] = [texts[0][i], texts[1][j]].map(line => line.match(TEMPORARY) ?? []);
		return theirs.filter((name, n) => {
			const [to, from] = [`stock ${inStock[i]} ${name}`, `ours ${inOurs[j]} ${own[n]}`];
			if (!names.has(to)) names.set(to, own[n]);
			if (!names.has(from)) names.set(from, name);
			return names.get(to) !== own[n] || names.get(from) !== name;
		}).length > 0;
	};
	// The longest list of lines that both have, from the end.
	const same = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
	for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) same[i][j] = a[i] === b[j] ? same[i + 1][j + 1] + 1 : Math.max(same[i + 1][j], same[i][j + 1]);
	const out = [];
	let differs = false;
	for (let i = 0, j = 0; i < a.length || j < b.length;) {
		if (i < a.length && j < b.length && a[i] === b[j]) {
			if (isOther(i, j)) out.push(j + 1);
			[i, j, differs] = [i + 1, j + 1, false];
			continue;
		}
		if (!differs) out.push(Math.min(j + 1, b.length));
		differs = true;
		if (j >= b.length || (i < a.length && same[i + 1][j] >= same[i][j + 1])) i++;
		else j++;
	}
	return out;
}

/** The Luau of each `{ luau, places }` with a call `__ran(LINE)` before each of its places. */
export function marked(lune, jobs) {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-reached-"));
	try {
		const [from, to] = [path.join(dir, "from.json"), path.join(dir, "to.json")];
		fs.writeFileSync(from, JSON.stringify(jobs));
		const done = spawnSync(lune, ["run", path.join(import.meta.dirname, "run/reached.luau"), from, to], { encoding: "utf8", timeout: 60000, env: interpreted });
		if (done.error || done.status !== 0) throw done.error ?? new Error(done.stdout + done.stderr);
		return JSON.parse(fs.readFileSync(to, "utf8"));
	} finally {
		fs.rmSync(dir, { recursive: true });
	}
}

/** What Bloodmoon makes of a fixture. */
function made(file) {
	const root = path.join(here, "../..");
	const exe = process.env.BLOODMOON ?? ["bloodmoon.exe", "bloodmoon"].map(f => path.join(root, f)).find(f => fs.existsSync(f));
	if (!exe) throw new Error(`tests/fixtures/ours.txt lists ${file}: run \`blood build bloodmoon.main --dev -o bloodmoon.exe\` first`);
	const done = spawnSync(exe, ["--project", "tests/reference/roblox-ts", `tests/fixtures/${file}`], { cwd: root, encoding: "utf8" });
	if (done.status !== 0) throw new Error(`Bloodmoon does not take tests/fixtures/${file}: ${done.error?.message ?? done.stdout + done.stderr}`);
	return done.stdout;
}

/** Writes the expected files of a fixture. `stock` is the file with what stock roblox-ts makes of it. */
export function keep(file, stock, all = reasons()) {
	const { name } = path.parse(file);
	if (all.has(file)) {
		fs.mkdirSync(path.dirname(stockOf(name)), { recursive: true });
		fs.copyFileSync(stock, stockOf(name));
		// A job that only asks what stock makes has no program of ours: the file stays then.
		if (process.env.BLOODMOON !== "none") fs.writeFileSync(path.join(here, `${name}.luau`), made(file));
	} else {
		fs.copyFileSync(stock, path.join(here, `${name}.luau`));
		fs.rmSync(stockOf(name), { force: true });
	}
}

/** Ends the script with 1 when a fixture has Luau that is not stock's and the list does not say so, or `more` is wrong. Writes nothing. */
export function check(files, stock, more = []) {
	const all = reasons();
	const other = files.filter(f => {
		const { name } = path.parse(f);
		const kept = all.has(f) ? stockOf(name) : path.join(here, `${name}.luau`);
		return !fs.existsSync(kept) || fs.readFileSync(kept, "utf8") !== fs.readFileSync(stock(name), "utf8");
	});
	const wrong = [...more, ...listed(all), ...other.map(f => `tests/fixtures/${all.has(f) ? "stock/" : ""}${path.parse(f).name}.luau is not what stock roblox-ts makes of ${f}`)];
	for (const line of wrong) console.log(line);
	console.log(`${files.length - other.length} of ${files.length} fixtures have stock's Luau as it is, ${all.size} of them beside Bloodmoon's own`);
	process.exit(wrong.length > 0 ? 1 : 0);
}

/**
 * The same for the files of a suite that are compared but not run, such as `conformance`. `ours/SUITE.txt` lists them,
 * a line each: `PATH: FIXTURE`, or `PATH: FIXTURE, FIXTURE`. Each of those fixtures is in `ours.txt`, so that a run
 * shows what is repaired in the file. `ours/SUITE/PATH.luau` is what Bloodmoon makes of it.
 *
 * `wrong` says what is not right with the list itself. `own(path, luau)` is whether that is what is kept for a listed
 * path. `keep(luauOf)` writes them all anew, from what `luauOf(path)` gives.
 */
export function suite(name) {
	const file = path.join(here, "ours", `${name}.txt`);
	const dir = path.join(here, "ours", name);
	const all = fs.existsSync(file) ? reasons(file) : new Map();
	const shown = new Set([...reasons().keys()].map(f => path.parse(f).name));
	const at = p => path.join(dir, `${p.replace(/\.tsx?$/, "")}.luau`);
	const wrong = [];
	for (const [p, fixtures] of all) {
		for (const fixture of fixtures.split(", ")) if (!shown.has(fixture)) wrong.push(`tests/fixtures/ours/${name}.txt: ${p} names ${fixture}, which is no fixture in tests/fixtures/ours.txt`);
		if (!fs.existsSync(at(p))) wrong.push(`tests/fixtures/ours/${name}.txt: ${p} has no Luau of our own yet: run the script with \`--keep\``);
	}
	const kept = new Set([...all.keys()].map(at));
	const there = fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => path.join(e.parentPath, e.name)) : [];
	for (const f of there) if (!kept.has(f)) wrong.push(`tests/fixtures/${path.relative(here, f).replaceAll("\\", "/")} is of nothing that tests/fixtures/ours/${name}.txt lists`);
	return {
		all,
		wrong,
		own: (p, luau) => all.has(p) && fs.existsSync(at(p)) && fs.readFileSync(at(p), "utf8") === luau,
		keep(luauOf) {
			fs.rmSync(dir, { recursive: true, force: true });
			for (const p of all.keys()) {
				const luau = luauOf(p);
				if (luau === undefined) throw new Error(`tests/fixtures/ours/${name}.txt: Bloodmoon makes no Luau of ${p}`);
				fs.mkdirSync(path.dirname(at(p)), { recursive: true });
				fs.writeFileSync(at(p), luau);
			}
		},
	};
}

/**
 * The same for the files of public projects, of which this repository may keep no code: `ours/public.txt` has a line for
 * each, `REPO FILE: FIXTURE HASH`, or `REPO FILE: FIXTURE, FIXTURE HASH`. The hash is of what Bloodmoon makes of the file.
 * Someone who adds a line leaves it out, and `node tests/scripts/public.mjs --keep` writes it.
 */
export function ofProjects(repos) {
	const file = path.join(here, "ours/public.txt");
	const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
	const shown = new Set([...reasons().keys()].map(f => path.parse(f).name));
	const all = new Map();
	const wrong = [];
	for (const [n, line] of lines.entries()) {
		if (line === "" || line.startsWith("#")) continue;
		const [, repo, f, fixtures, hash] = /^(\S+\/\S+) (.+): (\w+(?:, \w+)*)(?: ([0-9a-f]{12}))?$/.exec(line) ?? [];
		if (!repo) throw new Error(`tests/fixtures/ours/public.txt: a line has to be \`REPO FILE: FIXTURE HASH\`, not: ${line}`);
		const key = `${repo} ${f}`;
		if (all.has(key)) throw new Error(`tests/fixtures/ours/public.txt has ${key} twice`);
		all.set(key, { n, repo, f, fixtures, hash });
		if (!repos.includes(repo)) wrong.push(`${key}: tests/fixtures/public.json has no such project`);
		for (const fixture of fixtures.split(", ")) if (!shown.has(fixture)) wrong.push(`${key}: ${fixture} is no fixture in tests/fixtures/ours.txt`);
	}
	return {
		/** The fixtures that show why the file is not as stock has it. */
		why: (repo, f) => all.get(`${repo} ${f}`)?.fixtures,
		/** Whether `text`, which is not what stock makes of the file, is what is meant. With `keep` it is so from now on, for a listed file. */
		fits(repo, f, text, keep) {
			const line = all.get(`${repo} ${f}`);
			if (!line) return false;
			line.differs = true;
			const hash = createHash("sha256").update(text).digest("hex").slice(0, 12);
			if (keep) line.hash = hash;
			return (line.fits = line.hash === hash);
		},
		/** What is wrong with the list, a line each, after `results` of `public.mjs`: those of the projects that were compared. */
		wrong(results) {
			const out = [...wrong];
			for (const [key, { repo, hash, differs, fits }] of all) {
				const r = results.find(r => r.p.repo === repo);
				if (!r) continue;
				if (!r.right.ok || !r.ours.ok) out.push(`${key}: its project is refused, so nothing is compared`);
				else if (!differs) out.push(`${key}: it is as stock has it, or no longer there: take the line out`);
				else if (!hash) out.push(`${key}: it has no hash yet: \`node tests/scripts/public.mjs --keep ${repo}\` writes it`);
				else if (!fits) out.push(`${key}: our Luau is another than the one that is meant`);
			}
			return out;
		},
		/** Writes the hashes. */
		save() {
			for (const { n, repo, f, fixtures, hash } of all.values()) lines[n] = `${repo} ${f}: ${fixtures}${hash ? ` ${hash}` : ""}`;
			fs.writeFileSync(file, lines.join("\n"));
		},
	};
}
