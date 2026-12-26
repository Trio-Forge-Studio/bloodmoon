// Runs a command and measures it: wall time, CPU time of the whole process tree, and peak
// memory. Each run gets a systemd scope of its own, so its cgroup holds every process it starts.
// The peak resident memory is sampled every few milliseconds over all those processes; the
// cgroup's own peak, which also counts page cache, is kept next to it.
//
// `measureOne` asks the kernel about the process when it has ended, which is exact, counts its page faults too and needs no
// systemd, but is only right for a compiler that is one process, as Bloodmoon is.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { usedByAll } from "./quiet.mjs";

const SCRIPT = path.join(import.meta.dirname, "measure.sh");
const ONE = path.join(import.meta.dirname, "measure-one.py");
const PAGE = 4096;
let counter = 0;

function cgroupOf(unit) {
	const base = fs.readFileSync("/proc/self/cgroup", "utf8").trim().split("::")[1];
	// Scopes of `systemd-run --user` live in app.slice of the user's manager.
	const manager = base.slice(0, base.indexOf("user@") + base.slice(base.indexOf("user@")).indexOf("/"));
	return `/sys/fs/cgroup${manager}/app.slice/${unit}.scope`;
}

function rssOf(cgroup) {
	let total = 0;
	let pids = [];
	try {
		pids = fs.readFileSync(path.join(cgroup, "cgroup.procs"), "utf8").split("\n").filter(Boolean);
	} catch {
		return undefined;
	}
	for (const pid of pids) {
		try {
			const [, resident] = fs.readFileSync(`/proc/${pid}/statm`, "utf8").split(" ");
			total += Number(resident) * PAGE;
		} catch {}
	}
	return total;
}

/** As `measure`, for a program of one process, without a scope. `rss` is the peak the kernel kept, and `faults` its page faults. */
export function measureOne(file, args, { cwd } = {}) {
	const report = path.join(os.tmpdir(), `bench-${process.pid}-${++counter}.txt`);
	return new Promise(resolve => {
		const [usedBefore, ownBefore, clock] = [usedByAll(), process.cpuUsage(), process.hrtime.bigint()];
		const child = spawn("python3", [ONE, report, file, ...args], { cwd });
		let stdout = "";
		let stderr = "";
		child.stdout.on("data", d => (stdout += d));
		child.stderr.on("data", d => (stderr += d));
		child.on("error", e => (stderr += e));
		child.on("close", () => {
			const [usedAfter, own, window] = [usedByAll(), process.cpuUsage(ownBefore), Number(process.hrtime.bigint() - clock) / 1e9];
			const fields = { code: -1 };
			if (fs.existsSync(report)) {
				for (const line of fs.readFileSync(report, "utf8").split("\n").filter(Boolean)) fields[line.split(" ")[0]] = Number(line.split(" ")[1]);
				fs.rmSync(report);
			}
			const cpu = fields.usage_usec / 1e6;
			resolve({
				code: fields.code,
				wall: fields.wall_ns / 1e9,
				cpu,
				window,
				others: usedBefore === undefined ? undefined : Math.max(0, usedAfter - usedBefore - cpu - (own.user + own.system) / 1e6),
				user: fields.user_usec / 1e6,
				system: fields.system_usec / 1e6,
				rss: fields.peak_kib * 1024,
				faults: fields.faults,
				stdout,
				stderr,
			});
		});
	});
}

/**
 * Runs `file args` in `cwd`. Answers `{ code, wall, cpu, user, system, rss, cgroupPeak, stdout, stderr }`,
 * times in seconds and memory in bytes, and `others`: the CPU seconds other programs
 * used in the `window` from before its start until after its end.
 */
export function measure(file, args, { cwd, env, timeout = 30 * 60 * 1000 } = {}) {
	const unit = `bench-${process.pid}-${++counter}-${Date.now()}`;
	const report = path.join(os.tmpdir(), `${unit}.txt`);
	return new Promise((resolve, reject) => {
		const [usedBefore, ownBefore, clock] = [usedByAll(), process.cpuUsage(), process.hrtime.bigint()];
		const child = spawn(
			"systemd-run",
			["--user", "--scope", "--quiet", `--unit=${unit}`, "-p", "MemoryAccounting=yes", "-p", "CPUAccounting=yes", "--", SCRIPT, report, file, ...args],
			{ cwd, env: { ...process.env, ...env } },
		);
		let stdout = "";
		let stderr = "";
		child.stdout.on("data", d => (stdout += d));
		child.stderr.on("data", d => (stderr += d));
		const cgroup = cgroupOf(unit);
		let rss = 0;
		const sampler = setInterval(() => {
			const now = rssOf(cgroup);
			if (now !== undefined) rss = Math.max(rss, now);
		}, 5);
		const killer = setTimeout(() => child.kill("SIGKILL"), timeout);
		child.on("close", () => {
			clearInterval(sampler);
			clearTimeout(killer);
			const [usedAfter, own, window] = [usedByAll(), process.cpuUsage(ownBefore), Number(process.hrtime.bigint() - clock) / 1e9];
			const fields = {};
			try {
				for (const line of fs.readFileSync(report, "utf8").split("\n")) {
					const [key, value] = line.split(" ");
					if (key) fields[key] = Number(value);
				}
				fs.rmSync(report);
			} catch {
				fields.code = -1;
			}
			// Outside a login of the user the scope is in another place, and nothing is seen of it.
			if (fields.code === 0 && rss === 0) return reject(new Error(`no memory of ${file} was seen in ${cgroup}`));
			resolve({
				code: fields.code,
				wall: fields.wall_ns / 1e9,
				cpu: fields.usage_usec / 1e6,
				window,
				others: usedBefore === undefined ? undefined : Math.max(0, usedAfter - usedBefore - fields.usage_usec / 1e6 - (own.user + own.system) / 1e6),
				user: fields.user_usec / 1e6,
				system: fields.system_usec / 1e6,
				rss,
				cgroupPeak: fields.memory_peak,
				stdout,
				stderr,
			});
		});
	});
}
