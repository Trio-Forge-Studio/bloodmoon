// node benchmark/since.mjs (--run RUN | --npm VERSION | --program PATH) [--against VERSION | --old PATH] [--games small-plain,...] [--turns 24] [--usual-cores]
// node benchmark/since.mjs --level DIR [the same, but --usual-cores]
//
// Has Bloodmoon got slower since the last release? Builds games of the benchmark with the new program and with the one
// on npm, in turns, both with `--cores 1` and held to one core, and compares the CPU time they take. With `--usual-cores` both
// run as people run them, and it compares how long they take. For a person to run before a release, on Linux. Whether the
// Luau is right, check.mjs says.
//
// Exit 0: not slower. 1: slower, by more than 3 % in one game. 3: the machine was too noisy to tell. 2: it could not be
// measured at all. A higher peak memory is said, and fails nothing.
//
//   --run RUN            the new program, from that run of packages.yml: made as those on npm are, with profile data
//   --npm VERSION        or that version on npm
//   --program PATH       or any program. How it was built makes more than 3 % of difference: compare like with like
//   --against VERSION    the version on npm to compare with (default: the latest)
//   --old PATH           or any program
//   --games a,b          SIZE-VARIANT (default: small-plain,medium-plain,small-flamework-v1)
//   --turns N            builds of each program for each game (default: 24). A game that cannot be told goes on, up to
//                        four times as many
//   --usual-cores        start both without `--cores` and on every core, so that each takes as many as it does by itself. What
//                        is compared is then the time that passes; the CPU time is said beside it, and fails nothing. Said is also
//                        when the new program goes over a bound of what several cores may cost, beside itself with `--cores 1`
//   --save FILE          every build, as JSON
//   --level DIR          ask for more than "not slower": level, in CPU time and memory, in four games (lib/level.mjs). 96 turns of
//                        each game named, kept in DIR; the answer is that of all builds in DIR. Exit 0: level in all four. 1: not
//                        level. 3: not known yet. Without a new program it measures nothing and says what is in DIR
//   --any-machine        with --level: series of several machines count together, and each game needs 96 turns on two or more. So does
//                        .github/workflows/level.yml, where each job gets another machine
//
// Where `perf` may count them, the instructions of a build are said too, from builds of their own. They come the same to 0.01 % on the
// busiest machine, so they show a small change of the code at once. But fewer instructions are not less time, and they decide nothing.
// Compare them within one call only: they grow with the length of the project's path.
//
// The old program takes part twice, under two names. What the two differ by is what the machine makes up.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { VARIANTS, assemble, writeFlameworkBuild } from "./lib/assemble.mjs";
import { hashes, outputs } from "./lib/compare.mjs";
import { SIZES, generate } from "./generator/generate.mjs";
import { keepLatest, once, packages } from "./lib/kept.mjs";
import { NEEDED, TURNS, addPart, foreign, judge } from "./lib/level.mjs";
import { largePages, load, protections } from "./lib/machine.mjs";
import { measureOne } from "./lib/measure.mjs";
import { during } from "./lib/quiet.mjs";
import { cacheRoot } from "./lib/references.mjs";
import { median, more, percent, range, typical } from "./lib/turns.mjs";

/** How much more CPU time is slower. */
const LIMIT = 0.03;
/** How far beyond that "not slower" may be mistaken, and what "slower" has to be sure of at least. */
const MARGIN = 0.01;
/** How much more memory is said. */
const MEMORY = 0.05;
/** How many times the CPU time and the memory of one core several may take before it is said. */
const BOUNDS = { cpu: 2, rss: 1.5 };
const STACK = "ts5-dev";

const args = process.argv.slice(2);
const option = name => {
	const i = args.indexOf(`--${name}`);
	return i >= 0 ? args[i + 1] : undefined;
};
const say = text => console.log(`since: ${text}`);
function fail(message) {
	console.error(`since: ${message}`);
	process.exit(2);
}

const level = args.includes("--level") ? path.resolve(option("level") ?? fail("--level: which folder?")) : undefined;
const anyMachine = args.includes("--any-machine");
const asked = ["run", "npm", "program"].filter(name => args.includes(`--${name}`));
if (level && asked.length === 0) process.exit(judge(level, say, anyMachine));
if (level && args.includes("--usual-cores")) fail("--level is about one core: without --usual-cores");
if (process.platform !== "linux") fail("only on Linux: the kernel says what a build took. Nothing was measured.");
const system = `linux-${process.arch}`;
// On one core the CPU time says what the code costs. With more it says nothing of how long people wait.
const usual = args.includes("--usual-cores");
const judged = usual ? "wall" : "cpu";
const NAMES = { wall: "time", cpu: "CPU time" };
const how = usual ? "without --cores" : "--cores 1";
const turns = Number(option("turns") ?? (level ? TURNS : 24));
if (!(turns >= 6)) fail("--turns: 6 or more");
const games = (option("games") ?? (level ? Object.keys(NEEDED).join(",") : "small-plain,medium-plain,small-flamework-v1")).split(",").map(name => {
	const [, size, variant] = /^([a-z]+)-(.+)$/.exec(name) ?? [];
	if (!(size in SIZES) || !(variant in VARIANTS) || variant === "flamework-v2") fail(`--games: no game ${name}`);
	if (level && !(name in NEEDED)) fail(`--level is about ${Object.keys(NEEDED).join(", ")}, not ${name}`);
	return { name, size, variant };
});

// 1. The two programs.
const kept = path.join(cacheRoot, "programs");
const run = (file, argv, options) => {
	const done = spawnSync(file, argv, { encoding: "utf8", ...options });
	if (done.error || done.status !== 0) fail(`${file} ${argv.join(" ")}: ${done.error?.message ?? done.stderr.trim()}`);
	return done.stdout.trim();
};
function given(name) {
	const at = path.resolve(option(name));
	if (!fs.existsSync(at)) fail(`--${name}: no file ${at}`);
	return at;
}
function fromRun(id) {
	const { headSha, workflowName } = JSON.parse(run("gh", ["run", "view", id, "--json", "headSha,workflowName"], { cwd: import.meta.dirname }));
	const dir = once(path.join(kept, `run-${id}`), tmp => run("gh", ["run", "download", id, "-n", `program-${system}`, "-D", tmp], { cwd: import.meta.dirname }));
	keepLatest(kept, "run-");
	const exe = path.join(dir, "bloodmoon");
	fs.chmodSync(exe, 0o755);
	return { exe, from: `run ${id} of ${workflowName}, commit ${headSha.slice(0, 8)}` };
}
function fromNpm(asked) {
	const name = `@rofoundry/bloodmoon-${system}`;
	const version = asked ?? run("npm", ["view", name, "version"]);
	const dir = once(path.join(kept, `npm-${version}`), tmp => {
		const file = run("npm", ["pack", `${name}@${version}`, "--silent", "--pack-destination", tmp], { cwd: tmp }).split("\n").at(-1);
		run("tar", ["xzf", file], { cwd: tmp });
		fs.rmSync(path.join(tmp, file));
	});
	keepLatest(kept, "npm-");
	return { exe: path.join(dir, "package/bloodmoon"), from: `${version} from npm` };
}
if (asked.length !== 1 || !option(asked[0])) fail("say which program is new: --run RUN, --npm VERSION or --program PATH");
const fresh = option("run") ? fromRun(option("run")) : option("npm") ? fromNpm(option("npm")) : { exe: given("program"), from: `${given("program")}; this script cannot tell how it was built` };
const old = option("old") ? { exe: given("old"), from: `${given("old")}; this script cannot tell how it was built` } : fromNpm(option("against"));
say(`new: ${fresh.from}`);
say(`old: ${old.from}`);

// 2. The builds. All programs share one folder for each game, so that its path is the same for them.
const { modules } = packages(STACK, say, fail);
const work = path.join(cacheRoot, "work", `since-${process.pid}`);
process.on("exit", () => fs.rmSync(work, { recursive: true, force: true }));
// Also when it is stopped, by hand or by a time limit.
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(signal, () => process.exit(2));
const core = String(os.cpus().length - 1);
/** The instructions of one build, those of the kernel left out, or undefined where they cannot be counted. */
function instructions(game, dir, id) {
	clean(game, dir);
	const file = path.join(work, "instructions");
	spawnSync("perf", ["stat", "-x", ",", "-e", "instructions:u", "-o", file, PROGRAMS[id], ...(usual ? [] : ["--cores", "1"]), "-p", dir], { cwd: dir });
	const count = fs.existsSync(file) ? Number(/^(\d+),/m.exec(fs.readFileSync(file, "utf8"))?.[1]) : 0;
	fs.rmSync(file, { force: true });
	return count > 0 ? count : undefined;
}
const PROGRAMS = { old: old.exe, again: old.exe, new: fresh.exe, one: fresh.exe };

function clean(game, dir) {
	for (const p of ["out", "include", "node_modules/.cache"]) fs.rmSync(path.join(dir, p), { recursive: true, force: true });
	writeFlameworkBuild(dir, STACK, game.variant, modules);
}
async function build(game, dir, id) {
	clean(game, dir);
	const m = usual
		? await measureOne(PROGRAMS[id], [...(id === "one" ? ["--cores", "1"] : []), "-p", dir], { cwd: dir })
		: await measureOne("taskset", ["-c", core, PROGRAMS[id], "--cores", "1", "-p", dir], { cwd: dir });
	if (m.code !== 0 || !(m.cpu > 0)) fail(`the ${PROGRAMS[id] === fresh.exe ? "new" : "old"} program did not build ${game.name}: exit ${m.code}\n${(m.stdout + m.stderr).slice(0, 2000)}`);
	// A peak of nothing is a peak that was not seen, and would come out as no more memory.
	if (!(m.rss > 2 ** 20)) fail(`the memory of a build of ${game.name} was not measured: ${m.rss} bytes`);
	if (m.cpu > (m.wall + 1) * os.cpus().length) fail(`a build of ${m.wall.toFixed(2)} s cannot take ${m.cpu.toFixed(2)} s of CPU time: it is not measured right here`);
	return m;
}

// What each part of --level holds beside its builds.
const programs = Object.fromEntries(Object.entries({ new: fresh, old }).map(([id, { exe, from }]) => [id, { from, sha256: crypto.createHash("sha256").update(fs.readFileSync(exe)).digest("hex") }]));
// Since its last start: what was changed with a restart makes it another one.
const machine = `${os.cpus()[0].model}, ${os.cpus().length} cores, ${os.hostname()}, ${fs.readFileSync("/proc/sys/kernel/random/boot_id", "utf8").trim()}`;
if (level) {
	const strange = foreign(level, { ...programs, machine }, anyMachine);
	if (strange) fail(`${level} holds builds that these cannot be put to: ${strange}. Take another folder`);
}

const verdicts = [];
const saved = { new: fresh.from, old: old.from, how, judged, games: {} };
for (const game of games) {
	const dir = path.join(work, game.name);
	const generated = path.join(work, "generated", game.size);
	if (!fs.existsSync(generated)) generate({ size: game.size, seed: 1, out: generated });
	assemble({ dir, stack: STACK, variant: game.variant, generated, modules });

	// One build of each that does not count, and what it wrote.
	const wrote = {};
	for (const id of ["old", "new"]) {
		await build(game, dir, id);
		wrote[id] = hashes(outputs(dir));
	}
	const files = new Set([...Object.keys(wrote.old), ...Object.keys(wrote.new)]);
	const other = [...files].filter(f => wrote.old[f] !== wrote.new[f]).length;

	const made = { old: [], again: [], new: [] };
	// The new program with `--cores 1`, for the bounds: they are far enough from what is usual that few builds tell.
	const one = [];
	let slower;
	let noise;
	let verdict;
	const started = load().one;
	do {
		for (let t = 0; t < turns; t++) {
			// A B C, then C B A, then the same from the next one on: what slowly rises or falls beside it hits all alike.
			const ids = Object.keys(made);
			const first = Math.floor(t / 2) % 3;
			const order = [...ids.slice(first), ...ids.slice(0, first)];
			for (const id of t % 2 ? order.reverse() : order) made[id].push(await build(game, dir, id));
			if (usual && t % 4 === 0) one.push(await build(game, dir, "one"));
		}
		const took = Object.fromEntries(Object.entries(made).map(([id, builds]) => [id, builds.map(b => b[judged])]));
		slower = more([took.new, [...took.old, ...took.again]]);
		noise = more([took.again, took.old]);
		const apart = Math.abs(noise.value);
		if (slower.value > LIMIT && slower.low > Math.max(MARGIN, apart)) verdict = "slower";
		else if (slower.value <= LIMIT && slower.high <= LIMIT + MARGIN && apart <= LIMIT) verdict = "not slower";
		else verdict = "cannot tell";
	} while (!level && verdict === "cannot tell" && made.new.length < 4 * turns);
	const counted = { new: instructions(game, dir, "new"), old: instructions(game, dir, "old") };
	fs.rmSync(dir, { recursive: true, force: true });

	const builds = Object.fromEntries(Object.entries({ ...made, one }).map(([id, builds]) => [id, builds.map(({ cpu, user, system, wall, rss, faults, others, window }) => ({ cpu, user, system, wall, rss, faults, others, window }))]));
	if (level) {
		say(`${game.name}: ${turns} turns, in ${addPart(level, { game: game.name, at: new Date().toISOString(), ...programs, machine, processor: os.cpus()[0].model, protections: protections(), largePages: largePages(), core, instructions: counted, builds })}`);
		continue;
	}
	saved.games[game.name] = builds;
	if (option("save")) fs.writeFileSync(option("save"), JSON.stringify(saved));
	const usually = (builds, what) => typical(builds.map(b => b[what]));
	const ms = (builds, what) => `${(1000 * usually(builds, what)).toFixed(0)} ms`;
	const olds = [...made.old, ...made.again];
	const all = [...made.old, ...made.again, ...made.new];
	console.log(`\n${game.name}, ${how}: ${verdict.toUpperCase()}`);
	console.log(`    new against old       ${range(slower)}   ${NAMES[judged]} ${ms(made.new, judged)} against ${ms(olds, judged)}`);
	console.log(`    old against itself    ${range(noise)}`);
	if (usual) console.log(`    CPU time              ${percent(usually(made.new, "cpu") / usually(olds, "cpu") - 1)}   ${ms(made.new, "cpu")} against ${ms(olds, "cpu")}`);
	if (counted.new && counted.old) console.log(`    instructions          ${percent(counted.new / counted.old - 1)}   ${(counted.new / 1e6).toFixed(1)} M against ${(counted.old / 1e6).toFixed(1)}; decides nothing`);
	console.log(`    ${made.new.length} turns, load ${started.toFixed(2)} at the start, ${during(all).toFixed(2)} cores used by other programs meanwhile`);
	const peak = builds => median(builds.map(b => b.rss)) / 2 ** 20;
	const [was, is] = [peak(olds), peak(made.new)];
	if (is / was - 1 > MEMORY) console.log(`    MORE MEMORY: ${is.toFixed(0)} MiB against ${was.toFixed(0)}, ${percent(is / was - 1)}`);
	else console.log(`    memory ${is.toFixed(0)} MiB against ${was.toFixed(0)}`);
	if (usual) {
		const cpu = usually(made.new, "cpu") / usually(one, "cpu");
		const rss = is / peak(one);
		const over = [cpu > BOUNDS.cpu && `${BOUNDS.cpu} times the CPU time`, rss > BOUNDS.rss && `${BOUNDS.rss} times the memory`].filter(Boolean);
		console.log(`    ${over.length > 0 ? `OVER THE BOUND of ${over.join(" and ")}: ` : ""}the new program takes ${cpu.toFixed(2)} times the CPU time and ${rss.toFixed(2)} times the memory it takes with --cores 1`);
	}
	if (other > 0) console.log(`    ${other} of ${files.size} files come out different`);
	verdicts.push(verdict);
}

console.log("");
if (level) process.exit(judge(level, say, anyMachine));
if (verdicts.includes("slower")) {
	say(`SLOWER by more than ${100 * LIMIT} %, ${how}. What to do is in release/npm/README.md, "A release".`);
	process.exit(1);
}
if (verdicts.includes("cannot tell")) {
	say("CANNOT TELL: the machine was too noisy, or the difference too near to the limit. Run it again when less runs beside it.");
	process.exit(3);
}
say(`not slower, ${how}: at most ${100 * LIMIT} % more ${NAMES[judged]} in each game`);
