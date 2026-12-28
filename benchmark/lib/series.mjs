// A series that can go on where it stopped. It is made of turns, one kind of build of one size of the game each, with all compilers in it.
// A turn is written to a file of its own when it ends, and a new start takes what is there. So a stop costs one turn, and no turn has to
// be longer than a few minutes. Compilers are compared within a turn only, as the machine's speed may change between two.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

/** What a series is of. A turn made with anything else in here is of another series: see `differs`. */
export const identity = ({ game, versions, programs, settings, machine: m }) => ({
	game,
	versions,
	programs,
	settings,
	machine: { cpu: m.cpu, clock: m.clock, logicalCpus: m.logicalCpus, cgroupCpuLimit: m.cgroupCpuLimit, os: m.os, node: m.node, protections: m.protections, largePages: m.largePages },
});

export const sha256 = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");

/** The first thing that is not the same in two values, as `versions.bloodmoon.commit: a, not b`, or undefined. */
export function differs(was, is, at = "") {
	if (was !== null && is !== null && typeof was === "object" && typeof is === "object") {
		for (const key of new Set([...Object.keys(was), ...Object.keys(is)])) {
			const found = differs(was[key], is[key], at ? `${at}.${key}` : key);
			if (found) return found;
		}
		return undefined;
	}
	return was === is ? undefined : `${at}: ${JSON.stringify(was)} there, ${JSON.stringify(is)} now`;
}

const write = (file, value) => {
	fs.writeFileSync(`${file}.tmp`, JSON.stringify(value));
	fs.renameSync(`${file}.tmp`, file);
};

/** Opens the series in `dir`, or begins it. Throws when what is there is of another one. */
export function openSeries(dir, of) {
	const head = path.join(dir, "series.json");
	// As it comes back from a file, without what is undefined.
	const now = JSON.parse(JSON.stringify(of));
	if (fs.existsSync(head)) {
		const found = differs(JSON.parse(fs.readFileSync(head, "utf8")), now);
		if (found) throw new Error(`${dir} holds turns of another series (${found}). Delete it, or give this one another --out`);
	} else {
		fs.mkdirSync(dir, { recursive: true });
		write(head, now);
	}
	const file = (size, kind) => path.join(dir, `${size}.${kind}.json`);
	return {
		has: (size, kind) => fs.existsSync(file(size, kind)),
		load: (size, kind) => JSON.parse(fs.readFileSync(file(size, kind), "utf8")),
		save: (size, kind, turn) => write(file(size, kind), turn),
		/** Keeps a turn that does not count, with the reason, so that anybody can see what was thrown away. Nothing reads it again. */
		discard: (size, kind, turn) => {
			fs.mkdirSync(path.join(dir, "thrown-away"), { recursive: true });
			write(path.join(dir, "thrown-away", `${size}.${kind}.${turn.started.replace(/[:.]/g, "-")}.json`), turn);
		},
	};
}
