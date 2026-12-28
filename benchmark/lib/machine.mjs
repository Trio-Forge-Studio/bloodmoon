// What the measurements ran on.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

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

/** What the kernel does against each weakness of the processor, as it says: `{ spectre_v2: "Mitigation: …" }`. It makes page faults dearer. */
export function protections() {
	const dir = "/sys/devices/system/cpu/vulnerabilities";
	return Object.fromEntries((fs.existsSync(dir) ? fs.readdirSync(dir) : []).sort().map(name => [name, read(path.join(dir, name)) ?? "unknown"]));
}

/** How the kernel gives out large pages, as it says: `{ enabled: "always", defrag: "madvise" }`. With them a program has fewer page faults. */
export function largePages() {
	const chosen = file => /\[(.+)\]/.exec(read(`/sys/kernel/mm/transparent_hugepage/${file}`) ?? "")?.[1] ?? "unknown";
	return { enabled: chosen("enabled"), defrag: chosen("defrag") };
}

/** Whether this process and what it starts may have large pages (lib/no-large-pages.py). */
export const largePagesAllowed = () => /^THP_enabled:\s+1$/m.test(read("/proc/self/status") ?? "");

/**
 * The clock the processor's own counter runs at, in MHz, as the kernel measured it when the machine started. A virtual server may be moved to
 * another physical one, whose processor has the same name: then this tells.
 */
export function clock() {
	const bogomips = /^bogomips\s*:\s*([\d.]+)$/im.exec(read("/proc/cpuinfo") ?? "")?.[1];
	return bogomips && Math.round(Number(bogomips) / 2);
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
		clock: clock(),
		logicalCpus: cpus.length,
		cgroupCpuLimit: cpuLimit(),
		memory: os.totalmem(),
		node: process.version,
		protections: protections(),
		largePages: { ...largePages(), allowed: largePagesAllowed() },
		load: load(),
	};
}
