// Whether the machine was quiet: how much of its processors programs other than the one being timed used.
//
// The load average does not tell. It counts the threads of the compiler that is timed, so one that uses many
// cores raises it by itself: to 2 or 3 for rbxts-rs, on a machine with nothing else to do. So the kernel's
// count of all processor time (/proc/stat, with what the host took away) is read before and after each
// build, and what the build used itself (its cgroup) and the runner are taken off.
import fs from "node:fs";

/**
 * Cores that others may use, at most, before the series, after it, and over all the builds of one compiler in
 * one scenario. Other work slows a compiler that uses many cores more than one that uses one, so a busy
 * machine does not only make the times longer, it changes who is ahead. Half a core is a tenth of the five
 * this server is given: the same tenth that `steady.mjs` allows the machine's speed. What a compiler uses
 * itself is not in it, so no compiler can break the limit alone.
 */
export const LIMIT = 0.5;
/** What it takes to start a build in a scope of its own, in seconds of processor time that are not the build's: about 0.03. */
const START = 0.05;

/** Seconds of processor time all programs have used since the machine started. */
export function usedByAll() {
	try {
		const f = fs.readFileSync("/proc/stat", "utf8").split("\n", 1)[0].trim().split(/\s+/).slice(1).map(Number);
		// user, nice, system, irq, softirq, steal; not idle and waiting for a disk.
		return (f[0] + f[1] + f[2] + f[5] + f[6] + f[7]) / 100;
	} catch {
		return undefined;
	}
}

/** Cores used by others while nothing of ours runs, over `seconds`. */
export async function sample(seconds = 20) {
	const [used, own, clock] = [usedByAll(), process.cpuUsage(), process.hrtime.bigint()];
	await new Promise(r => setTimeout(r, seconds * 1000));
	const mine = process.cpuUsage(own);
	return Math.max(0, usedByAll() - used - (mine.user + mine.system) / 1e6) / (Number(process.hrtime.bigint() - clock) / 1e9);
}

/** Cores used by others while `builds` ran, or undefined where the kernel does not tell. */
export function during(builds) {
	if (builds.length === 0 || builds.some(b => b.others === undefined)) return undefined;
	return builds.reduce((n, b) => n + Math.max(0, b.others - START), 0) / builds.reduce((n, b) => n + b.window, 0);
}

/**
 * Whether others used more than the limit during one build. Such a build does not count, and another is
 * made in its place: a burst of other work of a second would otherwise cost a series of an hour. Only what
 * others used decides, never how long the build took.
 */
export const disturbed = build => (during([build]) ?? 0) > LIMIT;

/** What every process has used so far, its own and that of the children it waited for: `Map` of pid and start. */
export function programs() {
	const all = new Map();
	for (const pid of fs.readdirSync("/proc")) {
		if (!/^\d+$/.test(pid)) continue;
		try {
			const text = fs.readFileSync(`/proc/${pid}/stat`, "utf8");
			const f = text.slice(text.lastIndexOf(")") + 2).split(" ").map(Number);
			all.set(`${pid} ${f[19]}`, { pid: Number(pid), name: text.slice(text.indexOf("(") + 1, text.lastIndexOf(")")), parent: f[1], own: (f[11] + f[12]) / 100, ended: (f[13] + f[14]) / 100 });
		} catch {}
	}
	return all;
}

/**
 * The programs other than this one that used most between two `programs()`, with their parents. Children that
 * ended in between are named by the process that waited for them. For the log: results name nobody.
 */
export function busiestBetween(before, after, count = 3) {
	const byPid = new Map([...after.values()].map(p => [p.pid, p]));
	const used = [];
	for (const [key, p] of after) {
		if (p.pid === process.pid) continue;
		const was = before.get(key) ?? { own: 0, ended: 0 };
		const from = `${p.name} ${p.pid} of ${byPid.get(p.parent)?.name ?? "?"} ${p.parent}`;
		used.push([p.own - was.own, from], [before.has(key) ? p.ended - was.ended : 0, `ended children of ${from}`]);
	}
	return used.filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, count).map(([s, name]) => `${s.toFixed(2)} s ${name}`);
}
