// The results of the benchmark that the site shows, read from benchmark/results/*.json while building:
// a full build of the medium game with roblox-ts, rbxts-rs and Bloodmoon, without and with Flamework.
// Each variant comes from the newest run that has all three, and is left out unless every build
// finished and Bloodmoon's output was the same as roblox-ts's for every file.
import { ahead, first, type Build } from "./ahead";
import { listRepo, readRepo } from "./golden";

export interface Stat {
	median: number;
	min: number;
	max: number;
}
export interface Scenario {
	complete?: boolean;
	right?: boolean;
	wall: Stat;
	rss: Stat;
	check?: { identical: number; different: number; missing: number };
	runs: Build[];
}
export interface Results {
	started: string;
	settings: { runs: number };
	versions: Record<string, { label: string }>;
	sizes: Record<string, { files?: Record<string, number>; variants: Record<string, Record<string, { scenarios?: Record<string, Scenario> }>> }>;
}

/** The benchmark's names: the size, the compiler held as the reference, and Bloodmoon. */
export const size = "medium";
const them = "roblox-ts-dev";
export const us = "bloodmoon";
/** The other native compiler, and what builds Flamework with it: version 2, where the others have 1. */
const shown = [
	{ variant: "plain", label: "Without Flamework", other: { variant: "plain", id: "rbxts-rs" } },
	{ variant: "flamework-v1", label: "With Flamework", other: { variant: "flamework-v2", id: "flamework-rs" } },
];

export const runs = listRepo("benchmark/results")
	.filter((f) => f.endsWith(".json"))
	.map((f) => JSON.parse(readRepo(`benchmark/results/${f}`)) as Results)
	.sort((a, b) => b.started.localeCompare(a.started));

export const usable = (s?: Scenario) => s !== undefined && s.complete !== false && s.right !== false && !!s.wall && !!s.rss;
export const same = (s?: Scenario) => usable(s) && s!.check?.different === 0 && s!.check?.missing === 0;
export const scenario = (run: Results, of: string, variant: string, id: string, name: string) =>
	run.sizes?.[of]?.variants?.[variant]?.[id]?.scenarios?.[name];

/** A row of the landing page. `full` and `again` have roblox-ts, the other native compiler and Bloodmoon, in this order. */
export interface Row {
	variant: string;
	label: string;
	files?: number;
	full: Scenario[];
	/** A build again with nothing changed, when all three have it. */
	again?: Scenario[];
	run: Results;
}

export const rows: Row[] = shown.flatMap(({ variant, label, other }) => {
	for (const run of runs) {
		const all = (name: string) => [
			scenario(run, size, variant, them, name),
			scenario(run, size, other.variant, other.id, name),
			scenario(run, size, variant, us, name),
		];
		const [full, noop] = [all("full"), all("noop")];
		if (!full.every(usable) || !same(full[2])) continue;
		return [{ variant, label, files: run.sizes[size].files?.[variant], full: full as Scenario[], again: noop.every(usable) && same(noop[2]) ? (noop as Scenario[]) : undefined, run }];
	}
	return [];
});

/** The kinds of build that the tables of the page about speed have, in their order. */
export const kinds = [
	["full", "Everything, from nothing"],
	["noop", "Again, with nothing changed"],
	["leaf", "After a change in a file few others use"],
	["hub", "After a change inside a file many others use"],
	["hubType", "After a change to types many files use"],
] as const;

export type Variant = "plain" | "flamework";
/** What is compared without and with Flamework. */
export const native = {
	plain: { ours: "plain", theirs: "plain", id: "rbxts-rs" },
	flamework: { ours: "flamework-v1", theirs: "flamework-v2", id: "flamework-rs" },
};

/** One line of a table: the median of roblox-ts, the other native compiler and Bloodmoon, as far as each was timed. */
export interface Line {
	label: string;
	times: (number | undefined)[];
	/** The place of the one that is ahead of the others for sure (lib/ahead.ts). */
	first?: number;
	/** The other native compiler is ahead of Bloodmoon for sure. */
	behind: boolean;
}
const line = (run: Results, of: string, variant: Variant, kind: string, label: string): Line => {
	const { ours, theirs, id } = native[variant];
	const ourRun = scenario(run, of, ours, us, kind);
	// A time of Bloodmoon counts only when what it wrote was the same as roblox-ts's for every file.
	const all = [scenario(run, of, ours, them, kind), scenario(run, of, theirs, id, kind), same(ourRun) ? ourRun : undefined].map((s) => (usable(s) ? s! : undefined));
	const builds = all.map((s) => s?.runs);
	const [, other, own] = builds;
	return { label, times: all.map((s) => s?.wall.median), first: first(builds, "wall"), behind: !!other && !!own && ahead(other, own, "wall") };
};
/** The newest run that has both native compilers for a full build. */
const newest = (of: string, variant: Variant) => runs.find((r) => line(r, of, variant, "full", "").times.slice(1).every((t) => t !== undefined));

/** Each kind of build of the medium game. */
export function byKind(variant: Variant): Line[] {
	const run = newest(size, variant);
	if (!run) throw new Error("benchmark/results has no complete run of the medium game");
	return kinds.map(([kind, label]) => line(run, size, variant, kind, label)).filter((l) => l.times[2] !== undefined);
}
/** A full build of each size, without Flamework. */
export const bySize: Line[] = ["small", "medium", "large"].flatMap((of) => {
	const run = newest(of, "plain");
	return run ? [line(run, of, "plain", "full", `${run.sizes[of].files?.plain?.toLocaleString("en")} files`)] : [];
});
/** A full build of one game: the time and the memory of each compiler, Bloodmoon also as it is with `--cores 1`. */
export interface Full {
	label: string;
	builds: { name: string; time: number; memory: number; runs: Build[] }[];
	/** The place of the one that is ahead of the others for sure, in time and in memory. */
	first: { time?: number; memory?: number };
}
const full = (of: string, variant: Variant): Full[] => {
	const run = newest(of, variant);
	if (!run) return [];
	const { ours, theirs, id } = native[variant];
	const builds = [
		{ name: "roblox-ts", variant: ours, id: them },
		{ name: id, variant: theirs, id },
		{ name: "Bloodmoon", variant: ours, id: us },
		{ name: "Bloodmoon with --cores 1", variant: ours, id: "bloodmoon-cores-1" },
	].flatMap(({ name, variant, id }) => {
		const s = scenario(run, of, variant, id, "full");
		return usable(s) && (!id.startsWith(us) || same(s)) ? [{ name, time: s!.wall.median, memory: s!.rss.median, runs: s!.runs }] : [];
	});
	return [{ label: `${run.sizes[of].files?.[ours]?.toLocaleString("en")} files${variant === "flamework" ? ", with Flamework" : ""}`, builds, first: { time: first(builds.map((b) => b.runs), "wall"), memory: first(builds.map((b) => b.runs), "rss") } }];
};
export const fullBuilds: Full[] = [...["small", "medium", "large"].flatMap((of) => full(of, "plain")), ...full(size, "flamework")];
/** The lines in which the other native compiler is ahead of Bloodmoon. */
export const behind = (lines: Line[]) => lines.filter((l) => l.behind);

export const seconds = (s: number) => `${s.toFixed(s < 1 ? 2 : 1)} s`;
export const range = (s: Scenario) => `${seconds(s.wall.min)} to ${seconds(s.wall.max)}`;
export const day = (r: Results) => new Date(r.started).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
