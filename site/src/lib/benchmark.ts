// The results of the benchmark that the site shows, read from benchmark/results/*.json while building: roblox-ts and Bloodmoon,
// without and with Flamework. A time of Bloodmoon counts only when what it wrote was the same as roblox-ts's for every file.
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
}
export interface Results {
	started: string;
	versions: Record<string, { label: string }>;
	sizes: Record<string, { files?: Record<string, number>; variants: Record<string, Record<string, { scenarios?: Record<string, Scenario> }>> }>;
}

const them = "roblox-ts-dev";
const us = "bloodmoon";
/** The benchmark's names for a game without and with Flamework. */
const variants = { plain: "plain", flamework: "flamework-v1" };
export type Variant = keyof typeof variants;
export type Size = "medium" | "large";

const runs = listRepo("benchmark/results")
	.filter((f) => f.endsWith(".json"))
	.map((f) => JSON.parse(readRepo(`benchmark/results/${f}`)) as Results)
	.sort((a, b) => b.started.localeCompare(a.started));

const usable = (s?: Scenario) => s !== undefined && s.complete !== false && s.right !== false && !!s.wall && !!s.rss;
const same = (s?: Scenario) => usable(s) && s!.check?.different === 0 && s!.check?.missing === 0;
const scenario = (run: Results, of: Size, variant: Variant, id: string, name: string) => {
	const s = run.sizes?.[of]?.variants?.[variants[variant]]?.[id]?.scenarios?.[name];
	return (id === them ? usable(s) : same(s)) ? s : undefined;
};
/** Both compilers in one kind of build, roblox-ts first. Undefined when one was not timed, or did not count. */
const both = (run: Results, of: Size, variant: Variant, name: string) => {
	const [a, b] = [scenario(run, of, variant, them, name), scenario(run, of, variant, us, name)];
	return a && b ? ([a, b] as const) : undefined;
};
/** The newest run that has a full build of both. */
export const newest = (of: Size, variant: Variant) => runs.find((r) => both(r, of, variant, "full"));

/** A row of the landing page: the medium game, roblox-ts first and then Bloodmoon. */
export interface Row {
	label: string;
	full: readonly Scenario[];
	/** A build again with nothing changed, when both have it. */
	again?: readonly Scenario[];
}
export const rows: Row[] = (
	[
		["plain", "Without Flamework"],
		["flamework", "With Flamework"],
	] as const
).flatMap(([variant, label]) => {
	const run = newest("medium", variant);
	return run ? [{ label, full: both(run, "medium", variant, "full")!, again: both(run, "medium", variant, "noop") }] : [];
});

/** The kinds of build that the tables of the page about speed have, in their order. */
const kinds = [
	["full", "Everything, from nothing"],
	["noop", "Again, with nothing changed"],
	["leaf", "After a change in a file few others use"],
	["hub", "After a change inside a file many others use"],
	["hubType", "After a change to types many files use"],
] as const;

/** One line of a table: the median of each compiler, and how many times as long roblox-ts takes, rounded down. */
export interface Line {
	label: string;
	them: number;
	us: number;
	times: number;
}
/** Each kind of build of one game. */
export function byKind(variant: Variant, of: Size): Line[] {
	const run = newest(of, variant);
	if (!run) throw new Error(`benchmark/results has no complete run of the ${of} game`);
	return kinds.flatMap(([kind, label]) => {
		const timed = both(run, of, variant, kind);
		if (!timed) return [];
		const [a, b] = timed.map((s) => s.wall.median);
		return [{ label, them: a, us: b, times: Math.floor(a / b) }];
	});
}
/** How many files a game has. */
export const files = (variant: Variant, of: Size) => newest(of, variant)!.sizes[of].files![variants[variant]].toLocaleString("en");

/** A full build of one game: the time and the memory of each compiler, Bloodmoon also as it is with `--cores 1`. */
export interface Full {
	label: string;
	builds: { name: string; time: number; memory: number }[];
}
export const fullBuilds: Full[] = (["plain", "flamework"] as const).flatMap((variant) =>
	(["medium", "large"] as const).flatMap((of) => {
		const run = newest(of, variant);
		if (!run) return [];
		const builds = [
			["roblox-ts", them],
			["Bloodmoon", us],
			["Bloodmoon with --cores 1", "bloodmoon-cores-1"],
		].flatMap(([name, id]) => {
			const s = scenario(run, of, variant, id, "full");
			return s ? [{ name, time: s.wall.median, memory: s.rss.median }] : [];
		});
		return [{ label: `${files(variant, of)} files${variant === "flamework" ? ", with Flamework" : ""}`, builds }];
	}),
);

/** A time with three figures, for a table: 0.338 s, 1.02 s, 11.2 s. */
export const exact = (s: number) => `${s.toFixed(s < 1 ? 3 : s < 10 ? 2 : 1)} s`;
export const seconds = (s: number) => `${s.toFixed(s < 1 ? 2 : 1)} s`;
export const day = (r: Results) => new Date(r.started).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
