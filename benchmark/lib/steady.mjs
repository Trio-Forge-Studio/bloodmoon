// Whether the machine kept its speed during a turn: one fixed program, timed at its beginning and at its end. Compilers are timed in
// rounds, so a change of speed meets them alike, but a turn in which it changed much is taken again. Between turns it may change: the
// same program has taken 6.2 s on a shared server one evening and 2.6 s the next morning, so times of two turns, or of two series, are
// not to be compared.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { measure } from "./measure.mjs";
import { disturbed, during } from "./quiet.mjs";

// Single runs of a second vary by a fifth, so a median of five moves by a tenth by itself.
const RUNS = 11;
/** A turn in which the speed changed by more than this is to be taken again. */
export const TENTH = 0.1;

const median = l => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)];

/** By how much the slowest point is over the fastest, of wall or CPU time: 0.1 is a tenth. */
export function drift(points, what) {
	const all = points.map(p => p[what]);
	return Math.max(...all) / Math.min(...all) - 1;
}

/** The processor's speed while it builds, in cycles for each nanosecond of processor time (GHz), and its instructions for each cycle; undefined where `perf` may not count. */
function speed(exe, dir) {
	const { stderr } = spawnSync("perf", ["stat", "-x", ",", "-e", "cycles,instructions,task-clock", exe, "-p", dir], { cwd: dir, encoding: "utf8" });
	const of = Object.fromEntries((stderr ?? "").split("\n").map(l => l.split(",")).map(l => [l[2], Number(l[0])]));
	const [cycles, instructions, ms] = [of.cycles, of.instructions, of["task-clock"]];
	return cycles > 0 && ms > 0 ? { ghz: cycles / ms / 1e6, ipc: instructions / cycles } : undefined;
}

/** Times the program `exe` (a Bloodmoon) on full builds of the project `dir`: the medians of its runs. */
export async function steady({ exe, dir }) {
	const clean = () => ["out", "include", "node_modules/.cache"].forEach(p => fs.rmSync(path.join(dir, p), { recursive: true, force: true }));
	const build = async () => {
		clean();
		const m = await measure(exe, ["-p", dir], { cwd: dir });
		if (m.code !== 0) throw new Error(`the fixed program ${exe} ended with ${m.code}:\n${m.stdout}${m.stderr}`);
		return m;
	};
	// The first does not count: its files are not in memory yet.
	await build();
	const runs = [];
	let again = 0;
	while (runs.length < RUNS) {
		const run = await build();
		if (disturbed(run) && again < RUNS) again++;
		else runs.push(run);
	}
	// The speed of a shared machine changes, so five builds more say what it was.
	const speeds = [];
	for (let i = 0; i < 5; i++) {
		clean();
		const s = speed(exe, dir);
		if (s) speeds.push(s);
	}
	const of = what => median(speeds.map(s => s[what]));
	return { ...(speeds.length > 0 && { ghz: of("ghz"), ipc: of("ipc") }), wall: median(runs.map(r => r.wall)), cpu: median(runs.map(r => r.cpu)), walls: runs.map(r => r.wall), others: during(runs), again };
}
