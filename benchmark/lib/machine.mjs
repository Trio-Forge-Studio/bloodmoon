// What the measurements ran on.
import fs from "node:fs";
import os from "node:os";
import { execFileSync } from "node:child_process";

const read = file => {
	try {
		return fs.readFileSync(file, "utf8").trim();
	} catch {
		return undefined;
	}
};

export function cpuLimit() {
	const own = read("/proc/self/cgroup")?.split("::")[1];
	const limits = [];
	let at = own;
	while (at) {
		const max = read(`/sys/fs/cgroup${at}/cpu.max`);
		if (max && !max.startsWith("max")) {
			const [quota, period] = max.split(" ").map(Number);
			limits.push(quota / period);
		}
		at = at.slice(0, at.lastIndexOf("/"));
	}
	return limits.length ? Math.min(...limits) : undefined;
}

export function load() {
	const [one, five, fifteen] = os.loadavg();
	return { one, five, fifteen };
}

/** The processes using the most CPU right now, other than the runner. */
export function busiest(count = 5) {
	try {
		return execFileSync("ps", ["-eo", "pcpu,rss,comm", "--sort=-pcpu", "--no-headers"], { encoding: "utf8" })
			.trim()
			.split("\n")
			.slice(0, count)
			.map(line => line.trim().replace(/\s+/g, " "));
	} catch {
		return [];
	}
}

export function machine() {
	const cpus = os.cpus();
	return {
		host: "VPS (shared)",
		os: `${os.type()} ${os.release()}`,
		distro: read("/etc/os-release")?.match(/PRETTY_NAME="([^"]+)"/)?.[1],
		cpu: cpus[0]?.model,
		logicalCpus: cpus.length,
		cgroupCpuLimit: cpuLimit(),
		note: "5 shared cores: other tenants and agents run on the same machine, so times move with their load.",
		memory: os.totalmem(),
		node: process.version,
		load: load(),
		busiest: busiest(),
	};
}
