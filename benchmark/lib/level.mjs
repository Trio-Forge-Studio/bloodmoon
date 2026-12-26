// `since.mjs --level DIR`: is a program level with an older one? Each call adds its builds to the folder DIR, a file for each game,
// and the answer is that of all files in it: series of different hours count together, and none can be left out unseen.
//
// An answer holds for one machine in one state. The memory a program takes, and how much more than another, moves with the settings of
// the system, such as how it gives out large pages. When they were changed, begin again in another folder.
import fs from "node:fs";
import path from "node:path";
import { during } from "./quiet.mjs";
import { median, more, percent, range, typical } from "./turns.mjs";

/** The games that have to be level, and the turns it takes to tell level from 3 % slower in each. */
export const NEEDED = { "small-plain": 192, "medium-plain": 96, "small-flamework-v1": 96, "medium-flamework-v1": 96 };
/**
 * At GitHub, with `--any-machine`: its machines are less restless than ours, and an old program came out within 0.5 % of itself in
 * 48 turns. But how much slower a program is differs by up to 2 % from one machine to the next, so one machine is not enough.
 */
const ANYWHERE = { turns: 96, machines: 2 };
/** The turns of a game in one call. Small plain takes two, best at different hours. */
export const TURNS = 96;
/** Level is less than this much more CPU time, and less than this much more memory. */
const CPU = 0.015;
const MEMORY = 0.01;
/** How far the old program may be from itself. */
const APART = 0.03;

export function addPart(dir, part) {
	fs.mkdirSync(dir, { recursive: true });
	const file = path.join(dir, `${part.game}-${part.at.replace(/[:.]/g, "")}.json`);
	fs.writeFileSync(`${file}.tmp`, JSON.stringify(part));
	fs.renameSync(`${file}.tmp`, file);
	return file;
}

function read(dir) {
	const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith(".json")).sort() : [];
	return files.map(f => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));
}

/** What in `dir` is of other programs or, but for `anyMachine`, of another machine than `part`, or undefined. Such builds cannot be put together. */
export function foreign(dir, part, anyMachine) {
	for (const p of read(dir)) {
		for (const id of ["new", "old"]) if (p[id].sha256 !== part[id].sha256) return `the ${id} program was ${p[id].from}, not ${part[id].from}`;
		if (!anyMachine && p.machine !== part.machine) return "they were made on another machine, or before it was started again";
	}
	return undefined;
}

/** Says of each game what all parts in `dir` tell, and gives the exit code: 0 level, 1 not level, 3 not known. */
export function judge(dir, say, anyMachine) {
	const parts = read(dir);
	if (parts.length === 0) {
		say(`nothing in ${dir}`);
		return 2;
	}
	const strange = foreign(dir, parts[0], anyMachine);
	if (strange) {
		say(`the builds in ${dir} do not belong together: ${strange}`);
		return 2;
	}
	// Without this, a figure that is missing would be no more than that of the old program.
	const wanting = parts.find(p => ["new", "old", "again"].some(id => !p.builds[id]?.length || p.builds[id].some(b => !(b.cpu > 0 && b.wall > 0 && b.rss > 2 ** 20))));
	if (wanting) {
		say(`${wanting.game} of ${wanting.at} has builds whose time or memory was not measured. It tells nothing: take it out of ${dir} and measure again`);
		return 2;
	}
	say(`new: ${parts[0].new.from}`);
	say(`old: ${parts[0].old.from}`);
	// Page faults cost more with the protections on, and there are more of them without large pages, so an answer goes with both.
	const seen = new Map();
	for (const p of parts.filter(p => p.protections)) {
		const off = Object.entries(p.protections).filter(([, state]) => state.startsWith("Vulnerable"));
		const key = `${p.processor}; protections of the kernel ${off.length > 0 ? `off or not whole: ${off.map(([name]) => name).join(", ")}` : "on"}; large pages ${p.largePages.enabled}, defrag ${p.largePages.defrag}`;
		seen.set(key, (seen.get(key) ?? new Set()).add(p.machine));
	}
	for (const [key, machines] of seen) say(`${machines.size} of ${new Set(parts.map(p => p.machine)).size} machines: ${key}`);
	const no = [];
	const open = [];
	for (const [game, quiet] of Object.entries(NEEDED)) {
		const needed = anyMachine ? ANYWHERE.turns : quiet;
		const here = parts.filter(p => p.game === game);
		const turns = here.reduce((n, p) => n + p.builds.new.length, 0);
		if (turns === 0) {
			console.log(`\n${game}, --cores 1: NOT MEASURED`);
			open.push(`${game} (${needed} turns)`);
			continue;
		}
		const rows = (what, id) => here.map(p => [p.builds.new.map(b => b[what]), [...p.builds.old, ...p.builds.again].map(b => b[what])][id]);
		const against = what => more(...rows(what, 0).map((a, i) => [a, rows(what, 1)[i]]));
		const cpu = against("cpu");
		const wall = against("wall");
		const noise = more(...here.map(p => [p.builds.again.map(b => b.cpu), p.builds.old.map(b => b.cpu)]));
		const memory = here.reduce((sum, p, i) => sum + (median(rows("rss", 0)[i]) / median(rows("rss", 1)[i]) - 1) * p.builds.new.length, 0) / turns;
		// Memory hardly differs from build to build, so a restless machine does not excuse it.
		const restless = Math.abs(noise.value) > APART;
		const over = [!restless && cpu.value >= CPU && `CPU time ${percent(cpu.value)}`, memory >= MEMORY && `memory ${percent(memory)}`].filter(Boolean);
		let verdict = over.length > 0 ? "NOT LEVEL" : "LEVEL";
		const machines = new Set(here.map(p => p.machine)).size;
		if (turns < needed) {
			verdict = `NOT KNOWN YET, ${turns} of ${needed} turns`;
			open.push(`${game} (${needed - turns} turns more)`);
		} else if (anyMachine && machines < ANYWHERE.machines) {
			verdict = `NOT KNOWN YET, ${machines} of ${ANYWHERE.machines} machines`;
			open.push(`${game} (on another machine too)`);
		} else if (over.length > 0) no.push(`${game}: ${over.join(", ")}`);
		else if (restless) {
			verdict = "CANNOT TELL";
			open.push(`${game} (the old program differs from itself by ${percent(noise.value)}: once more)`);
		}
		const all = here.flatMap(p => [...p.builds.old, ...p.builds.again, ...p.builds.new]);
		// The middle of each series, then their mean: one middle of all would jump between a fast machine and a slow one.
		const middle = (what, id) => rows(what, id).reduce((sum, builds) => sum + median(builds) * builds.length, 0) / rows(what, id).flat().length;
		const values = (what, id, unit, digits) => (middle(what, id) * unit).toFixed(digits);
		console.log(`\n${game}, --cores 1: ${verdict}`);
		console.log(`    CPU time              ${range(cpu)}   ${values("cpu", 0, 1000, 0)} ms against ${values("cpu", 1, 1000, 0)}`);
		console.log(`    memory                ${percent(memory)}   ${values("rss", 0, 2 ** -20, 1)} MiB against ${values("rss", 1, 2 ** -20, 1)}`);
		console.log(`    time that passes      ${range(wall)}   ${values("wall", 0, 1000, 0)} ms against ${values("wall", 1, 1000, 0)}; decides nothing`);
		const counted = here.map(p => p.instructions).find(c => c?.new && c.old);
		if (counted) console.log(`    instructions          ${percent(counted.new / counted.old - 1)}   ${(counted.new / 1e6).toFixed(1)} M against ${(counted.old / 1e6).toFixed(1)}; decides nothing`);
		if (here.every(p => p.builds.new[0].faults !== undefined)) console.log(`    page faults           ${percent(middle("faults", 0) / middle("faults", 1) - 1)}   ${values("faults", 0, 1, 0)} against ${values("faults", 1, 1, 0)}; decide nothing`);
		console.log(`    old against itself    ${range(noise)}   CPU time`);
		if (here.length > 1) console.log(`    each series           ${here.map((p, i) => percent(typical(rows("cpu", 0)[i]) / typical(rows("cpu", 1)[i]) - 1)).join(", ")}   CPU time`);
		console.log(`    ${turns} turns in ${here.length} series: ${here.map(p => `${p.at.slice(0, 16)}Z, ${p.builds.new.length}`).join("; ")}. ${during(all).toFixed(2)} cores used by other programs meanwhile`);
	}
	console.log("");
	if (no.length > 0) {
		say(`NOT LEVEL. ${no.join(". ")}. Level is under ${100 * CPU} % more CPU time and under ${100 * MEMORY} % more memory.`);
		if (open.length > 0) say(`still open: ${open.join(", ")}`);
		return 1;
	}
	if (open.length > 0) {
		say(`NOT KNOWN YET. Still to measure: ${open.join(", ")}`);
		return 3;
	}
	say(`level in all four games: under ${100 * CPU} % more CPU time and under ${100 * MEMORY} % more memory, --cores 1`);
	return 0;
}
