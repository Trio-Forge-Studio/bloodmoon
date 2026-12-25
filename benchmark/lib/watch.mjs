// Watch mode: how long from saving a file to its Luau being written, for the compilers that
// have a watch mode. Each compiler watches its own copy of the project; the edits are those of
// the build scenarios.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { applyEdit } from "./graph.mjs";
import { compare, hashes, outputs } from "./compare.mjs";

export function outputOf(file) {
	let out = file.replace(/\.tsx?$/, ".luau");
	out = out.replace(/(^|\/)index\.luau$/, "$1init.luau");
	return path.join("out", out);
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function until(test, timeout) {
	const start = process.hrtime.bigint();
	while (!test()) {
		if (Number(process.hrtime.bigint() - start) / 1e9 > timeout) return undefined;
		await sleep(2);
	}
	return Number(process.hrtime.bigint() - start) / 1e9;
}

// Whether `file` holds `text`. It is read only when its size or time changed: a read raises an
// inotify event in a watched folder, and rbxts-rs restarts its debounce on every event, reads
// included, so reading the output every few milliseconds would hold its rebuild back.
const lastStat = new Map();
const has = (file, text) => {
	try {
		const { mtimeMs, size } = fs.statSync(file);
		const stamp = `${mtimeMs}:${size}`;
		const last = lastStat.get(`${file}|${text}`);
		if (last && last.stamp === stamp) return last.found;
		const found = fs.readFileSync(file, "utf8").includes(text);
		lastStat.set(`${file}|${text}`, { stamp, found });
		return found;
	} catch {
		return false;
	}
};

// The CPU seconds a process and every process under it have used so far, from /proc: user and
// system time of its threads, and of the children it waited for.
const TICK = Number(execFileSync("getconf", ["CLK_TCK"], { encoding: "utf8" }).trim()) || 100;
function treeCpu(root) {
	const stats = [];
	for (const name of fs.readdirSync("/proc")) {
		if (!/^\d+$/.test(name)) continue;
		try {
			const text = fs.readFileSync(`/proc/${name}/stat`, "utf8");
			// The name in brackets may hold spaces: the fields come after its last bracket.
			const f = text.slice(text.lastIndexOf(")") + 2).split(" ");
			stats.push({ pid: Number(name), ppid: Number(f[1]), ticks: Number(f[11]) + Number(f[12]) + Number(f[13]) + Number(f[14]) });
		} catch {}
	}
	const inTree = new Set([root]);
	for (let grew = true; grew; ) {
		grew = false;
		for (const s of stats) if (!inTree.has(s.pid) && inTree.has(s.ppid)) (inTree.add(s.pid), (grew = true));
	}
	return stats.filter(s => inTree.has(s.pid)).reduce((n, s) => n + s.ticks, 0) / TICK;
}

// How long a watcher is left alone to see what it costs while it waits.
const IDLE_SECONDS = 30;

/** What is in `dir` once nothing was written for a second (30 s at most). */
async function settled(dir) {
	let before, last;
	for (let i = 0; i < 30 || !last; i++) {
		if (i === 120) throw new Error(`${dir}: files come and go for two minutes`);
		if (i > 0) await sleep(1000);
		let texts;
		try {
			texts = outputs(dir);
		} catch (e) {
			// A compiler that writes a file under another name and renames it (rbxts-rs) took one away
			// between the listing and the reading: it is still writing.
			if (e.code !== "ENOENT") throw e;
			before = undefined;
			continue;
		}
		last = { files: hashes(texts), texts };
		const now = JSON.stringify(last.files);
		if (now === before) return last;
		before = now;
	}
	return last;
}

/** The comparisons of a watcher's edits as one: the worst of each count. */
const worst = checks => checks.reduce((a, b) => (b.unexplained + b.missing + b.extra > a.unexplained + a.missing + a.extra ? b : a));

const summary = times => {
	const sorted = [...times].sort((a, b) => a - b);
	return { median: sorted[Math.floor((sorted.length - 1) / 2)], min: sorted[0], max: sorted.at(-1), runs: times.length };
};

const live = new Set();
process.on("exit", () => {
	for (const child of live) child.kill("SIGKILL");
});

/**
 * Times `watchers`, `{ c, kinds }` each, in watch mode. All of them run at once, and each edit is given to
 * one after the other, waiting until it has written everything, with another one first each time: so
 * the times of one edit are taken within seconds of each other, whatever the machine's load does.
 * What the others cost meanwhile is their idle CPU, which is measured too.
 *
 * `rounds` times, all are started anew and get the leaf edits; the other edits come in the first only.
 */
export async function watchRuns({ watchers, projects, variant, edits, runs, rounds = 1, originals, slot = (_k, _l, fn) => fn() }) {
	const results = [];
	const found = new Map();
	for (let round = 0; round < rounds; round++) {
		const here = watchers.map(w => ({ ...w, kinds: w.kinds.filter(k => round === 0 || k === "leaf") })).filter(w => w.kinds.length > 0);
		if (here.length > 0) await slot("measure", `${variant} watch mode, round ${round + 1}`, () => watchRound(here, round));
	}
	for (const { c, kinds } of watchers) {
		for (const kind of kinds) {
			const all = found.get(`${c.id}|${kind}`) ?? [];
			const times = all.flatMap(x => x.times);
			const checks = all.flatMap(x => x.checks);
			const lost = all.reduce((n, x) => n + x.lost, 0);
			const notes = [];
			if (all.length > 1) notes.push(`${all.length} starts, median of each: ${all.map(x => (x.times.length ? summary(x.times).median.toFixed(2) : "none")).join(", ")}`);
			if (lost > 0) notes.push(`${lost} edits never reached the output`);
			if (all.length > 0) results.push({ compiler: c.id, edit: kind, times: all.map(x => x.times), wall: times.length ? summary(times) : undefined, check: checks.length ? worst(checks) : undefined, compared: checks.length, note: notes.join("; ") || undefined });
		}
	}
	return results;

	async function start({ c, kinds }) {
		const dir = projects[`${variant}/${c.id}`];
		for (const f of [edits.leaf, edits.hub]) applyEdit(dir, f, 0, originals[c.id][f]);
		for (const p of ["out", "include"]) fs.rmSync(path.join(dir, p), { recursive: true, force: true });
		const { file, args } = c.watch(dir);
		const child = spawn(file, args, { cwd: dir, stdio: ["ignore", "pipe", "pipe"] });
		live.add(child);
		child.once("exit", () => live.delete(child));
		let output = "";
		child.stdout.on("data", d => (output += d));
		child.stderr.on("data", d => (output += d));
		const outs = [edits.leaf, edits.hub].map(f => path.join(dir, outputOf(f)));
		if ((await until(() => outs.every(f => fs.existsSync(f)), 600)) === undefined) {
			results.push({ compiler: c.id, edit: "start", note: `no output after 600 s: ${output.slice(-300)}` });
			child.kill("SIGKILL");
			return undefined;
		}
		// Its first build may still be writing files when the two outputs exist.
		await settled(dir);
		return { c, kinds, dir, child };
	}

	async function watchRound(here, round) {
		const running = [];
		for (const w of here) {
			const started = await start(w);
			if (started) running.push(started);
		}
		await sleep(5000);
		if (round === 0) {
			// While nothing changes: the share of one core each takes.
			const before = running.map(w => treeCpu(w.child.pid));
			const clock = process.hrtime.bigint();
			await sleep(IDLE_SECONDS * 1000);
			const window = Number(process.hrtime.bigint() - clock) / 1e9;
			running.forEach((w, i) => {
				const cpu = treeCpu(w.child.pid) - before[i];
				results.push({ compiler: w.c.id, edit: "idle", window, cpu, share: cpu / window });
			});
		}
		for (const [kind, target, typed, base] of [
			["leaf", edits.leaf, false, 100],
			["hub", edits.hub, false, 100],
			["hubType", edits.hub, true, 200],
		]) {
			const those = running.filter(w => w.kinds.includes(kind));
			if (those.length === 0) continue;
			const mine = new Map(those.map(w => [w, { times: [], checks: [], lost: 0 }]));
			for (let r = 0; r < runs; r++) {
				const n = base + r;
				const wrote = new Map();
				for (let i = 0; i < those.length; i++) {
					const w = those[(i + r + round) % those.length];
					applyEdit(w.dir, target, n, originals[w.c.id][target], typed);
					const t = await until(() => has(path.join(w.dir, outputOf(target)), `benchmarkEdit = ${n}`), 120);
					if (t !== undefined) mine.get(w).times.push(t);
					else mine.get(w).lost++;
					await sleep(1500);
					wrote.set(w.c.id, await settled(w.dir));
				}
				// A watcher is compared with its reference's watcher, after the same edits: that does not
				// always write what a new process writes.
				for (const w of those) {
					const got = wrote.get(w.c.id);
					const want = wrote.get(w.c.reference);
					if (want) mine.get(w).checks.push(compare(got.files, want.files, { gotTexts: got.texts, wantTexts: want.texts, divergences: w.c.divergences }));
				}
			}
			for (const w of those) {
				applyEdit(w.dir, target, 0, originals[w.c.id][target]);
				await sleep(1500);
				await settled(w.dir);
				const key = `${w.c.id}|${kind}`;
				found.set(key, [...(found.get(key) ?? []), mine.get(w)]);
			}
		}
		for (const w of running) w.child.kill("SIGINT");
		await sleep(500);
		for (const w of running) w.child.kill("SIGKILL");
	}
}
