// What the measurements ran on.
import fs from "node:fs";
import os from "node:os";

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

export function machine() {
	const cpus = os.cpus();
	return {
		host: "a shared virtual server",
		os: `${os.type()} ${os.release()}`,
		distro: read("/etc/os-release")?.match(/PRETTY_NAME="([^"]+)"/)?.[1],
		cpu: cpus[0]?.model,
		logicalCpus: cpus.length,
		cgroupCpuLimit: cpuLimit(),
		memory: os.totalmem(),
		node: process.version,
		load: load(),
	};
}
