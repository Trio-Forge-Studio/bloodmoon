// node benchmark/run.mjs [options]
//
// Installs what is pinned, builds each variant of the benchmark game with each compiler, checks
// the Luau against the roblox-ts version each compiler follows, and writes the results to
// benchmark/results as JSON and Markdown. A series is made of turns, one kind of build of one size each, kept in
// benchmark/work/series/NAME as they end: the same command again goes on where it stopped (lib/series.mjs).
//
//   --sizes small,medium,large   which sizes of the game (default: small)
//   --compilers a,b              ids from lib/compilers.mjs (default: all but the optional); their references are added
//   --compilers-from FILE        further compilers, from a file of your own: `addCompilers` in lib/compilers.mjs
//   --variants plain,...         plain, flamework-v1, flamework-v2 (default: every one a compiler builds)
//   --scenarios full,noop,leaf,hub,hubType   (default: all five; hubType changes the hub's types too)
//   --now full,...               of the --scenarios, those to take now. The series is of all of them, and written when the last is there
//   --runs N                     timed runs of each scenario, in rounds of all compilers in random order (default: 5)
//   --native-runs N              timed runs of every compiler but roblox-ts (default: 25, or --runs with --trial). They build in a fraction of a second,
//                                so that five say little of which is ahead. The rounds after those of --runs are theirs alone
//   --watch                      also time watch mode, for the compilers that have one
//   --watch-edits leaf,hub,hubType   the edits timed in watch mode (default: all three)
//   --watch-rounds N             start the watchers N times, with the leaf edits each time (default: 1)
//   --watch-also a,b             of the --untimed compilers, those to time in watch mode, leaf only
//   --afresh                     when every timed turn of a size is there, also compare what each compiler but roblox-ts leaves after an edit with
//                                what it writes from nothing; told in the log and the results, throws nothing away
//   --lune                       also run the startup of each build in Lune
//   --no-install                 do not install or build anything missing
//   --seed N                     the generator's seed (default: 1)
//   --out NAME                   name of the result files (default: the date and sizes)
//   --results DIR                the folder for them (default: benchmark/results, or benchmark/work/results with a compiler from a file)
//   --large-pages                let the programs have large pages where the system gives them. Without it none has any, as most
//                                systems have it: they do not help every program alike
//   --trial                      not for benchmark/results: on a machine that need not be quiet (lib/quiet.mjs) or
//                                keep its speed (lib/steady.mjs). The files go to benchmark/work/not-kept
//   --untimed a,b                compilers built only for the output others are compared with, never
//                                timed: once, through the same edits as the others, and kept on disk
//                                for the next series (lib/references.mjs)
//   --prepare                    make the outputs of the --untimed compilers that are missing, and stop
//   --steady PATH                the fixed program that tells whether the machine kept its speed, a Bloodmoon
//                                (default: the one that is timed; lib/steady.mjs)
//   --slot PATH                  take turns through this machine's queue script (lib/slot.mjs):
//                                each turn and each round of watch mode alone, what the --untimed compilers build beside others
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { BENCH, VARIANTS, assemble, sourceFiles, stackDir, writeFlameworkBuild } from "./lib/assemble.mjs";
import { BLOODMOON_EXE, COMPILERS, addCompilers, byId } from "./lib/compilers.mjs";
import { SETTLED, stateOfFolder } from "./lib/folder.mjs";
import { measure } from "./lib/measure.mjs";
import { hashes, outputs, compare, luauOnly } from "./lib/compare.mjs";
import { withOwn } from "./lib/own.mjs";
import { importGraph, pickEdits, applyEdit } from "./lib/graph.mjs";
import { largePagesAllowed, machine, load } from "./lib/machine.mjs";
import { generate, SIZES } from "./generator/generate.mjs";
import { runLune } from "./lune/run.mjs";
import { LIMIT, busiestBetween, disturbed, during, programs } from "./lib/quiet.mjs";
import { identity, openSeries, sha256 } from "./lib/series.mjs";
import { TENTH, drift, steady } from "./lib/steady.mjs";
import { watchRuns } from "./lib/watch.mjs";
import { quietness, writeReport } from "./lib/report.mjs";
import { slots } from "./lib/slot.mjs";
import { chainName, gameCommit, loadReference, referenceName, saveReference } from "./lib/references.mjs";

const args = process.argv.slice(2);
const option = (name, fallback) => {
	const i = args.indexOf(`--${name}`);
	return i >= 0 && i + 1 < args.length && !args[i + 1].startsWith("--") ? args[i + 1] : fallback;
};
const flag = name => args.includes(`--${name}`);
// Becomes itself without large pages: what a process may have goes on to all it starts.
if (!flag("large-pages") && largePagesAllowed()) process.execve("/usr/bin/env", ["env", "python3", path.join(BENCH, "lib/no-large-pages.py"), process.execPath, ...process.argv.slice(1)], process.env);
const list = (name, fallback) => (option(name) ?? fallback).split(",").filter(Boolean);
// Beside those that are named, what is only there for its output.
const untimed = new Set([...list("untimed", ""), ...COMPILERS.filter(c => c.untimed).map(c => c.id)]);

const sizes = list("sizes", "small");
const runs = Number(option("runs", "5"));
const nativeRuns = Math.max(runs, Number(option("native-runs", flag("trial") || flag("prepare") ? "0" : "25")));
/** How many builds of a compiler have to count. `nativeRuns` is for those that are compared with a reference: all but roblox-ts. */
const wanted = c => (c.reference ? nativeRuns : runs);
// Rounds of a scenario at most, when builds are made again because the machine was not quiet (lib/quiet.mjs).
const ROUNDS = nativeRuns + 10;
// No round begins that would end later than this in a turn, in milliseconds, by the longest before it: others wait for the machine.
const LONGEST = 9 * 60 * 1000;
// How often a turn is taken that is not one to keep, before the series goes on without it.
const TRIES = 2;
const scenarios = list("scenarios", "full,noop,leaf,hub,hubType");
const now = list("now", scenarios.join(","));
const seed = Number(option("seed", "1"));
// The last of the usual rounds with the same edit as round `r`, after the same edit: an edit goes back and forth, and
// before round 0 there was none.
const lastLike = r => runs - 1 - ((r - runs + 1) % 2);
// BENCHMARK_WORK: another folder for the projects and the turns, so that two runs of this script do not share one.
const WORK = path.resolve(process.env.BENCHMARK_WORK ?? path.join(BENCH, "work"));
if (option("compilers-from")) await addCompilers(option("compilers-from"));
const STEADY_STACK = byId("bloodmoon").stack;

let chosen = option("compilers") ? list("compilers").map(id => byId(id) ?? fail(`No compiler ${id}`)) : COMPILERS.filter(c => !c.optional);
for (const c of [...chosen]) if (c.reference && !chosen.includes(byId(c.reference))) chosen.push(byId(c.reference));
// References first, so that each run of a scenario has the reference's output before the others'.
chosen.sort((a, b) => Number(Boolean(a.reference)) - Number(Boolean(b.reference)) || COMPILERS.indexOf(a) - COMPILERS.indexOf(b));
const variants = list("variants", Object.keys(VARIANTS).join(",")).filter(v => chosen.some(c => c.variants.includes(v)));

// The compilers of a variant. An untimed reference nobody of the variant compares with is left out.
function inVariant(variant) {
	const here = chosen.filter(c => c.variants.includes(variant));
	return here.filter(c => !untimed.has(c.id) || c.reference || here.some(o => o.reference === c.id));
}

function fail(message) {
	console.error(message);
	process.exit(1);
}

if (runs < 3 && !flag("trial") && !flag("prepare") && scenarios.some(s => s !== "full") && chosen.some(c => untimed.has(c.id))) {
	fail("--untimed needs --runs 3 or more: with fewer, a build that has to be made again has no kept output to be compared with. --trial makes none again.");
}

const log = (...m) => console.log(`[${new Date().toISOString().slice(11, 19)}]`, ...m);
const slot = slots(option("slot"), log);

// 1. What is pinned.
if (!flag("no-install")) {
	for (const stack of new Set([...chosen.map(c => c.stack), STEADY_STACK])) {
		if (!fs.existsSync(path.join(stackDir(stack), "node_modules"))) {
			log(`installing the ${stack} stack`);
			execFileSync("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: stackDir(stack), stdio: "inherit" });
		}
	}
	for (const c of chosen) {
		log(`checking ${c.label}`);
		c.install();
	}
}

// The fixed program of lib/steady.mjs, and what its stamp says it is.
const steadyExe = option("steady") ? path.resolve(option("steady")) : fs.existsSync(BLOODMOON_EXE) ? BLOODMOON_EXE : undefined;
if (option("steady") && !fs.existsSync(steadyExe)) fail(`--steady: no file ${steadyExe}`);
const programOf = exe => (fs.existsSync(`${exe}.json`) ? JSON.parse(fs.readFileSync(`${exe}.json`, "utf8")) : { commit: "unknown: no stamp beside it" });
const versions = Object.fromEntries(chosen.map(c => [c.id, { label: c.label, ...c.version() }]));
const results = {
	started: new Date().toISOString(),
	machine: machine(),
	game: gameCommit(),
	versions,
	settings: { sizes, runs, nativeRuns, scenarios, seed, variants, compilers: chosen.map(c => c.id), slot: Boolean(option("slot")), watch: "together" },
	sizes: {},
	turns: [],
};

const median = values => {
	const s = [...values].sort((a, b) => a - b);
	return s.length === 0 ? undefined : s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const summary = values => ({ median: median(values), min: Math.min(...values), max: Math.max(...values), runs: values.length });

/** Files a compiler's problems point at. */
function problemFiles(text) {
	const files = new Set();
	for (const m of text.replace(/\x1b\[[0-9;]*m/g, "").matchAll(/(src\/[^\s:()"]+\.tsx?)[:(]\d+/g)) files.add(m[1]);
	return [...files].sort();
}

/** The lines that say what went wrong, with paths from the project folder (no home folder in results). */
function problems(text) {
	return text
		.replace(/\x1b\[[0-9;]*m/g, "")
		.replaceAll(`${WORK}/`, "work/")
		.split("\n")
		.filter(line => /error|refuse|not support|cannot/i.test(line))
		.slice(0, 20);
}

function clean(dir, stack, variant) {
	// node_modules/.cache: what Bloodmoon keeps between builds, to stop at once when nothing changed.
	for (const p of ["out", "include", "node_modules/.cache"]) fs.rmSync(path.join(dir, p), { recursive: true, force: true });
	writeFlameworkBuild(dir, stack, variant);
}

const name = option("out", `${results.started.slice(0, 10)}-${sizes.join("-")}`);
// The programs that are timed, by what is in them: a version says nothing of how it was built.
const native = Object.fromEntries(chosen.filter(c => c.reference).map(c => [c.id, sha256(c.build("").file)]));
let series;
try {
	const of = { ...results, programs: { ...native, ...(steadyExe && { steady: sha256(steadyExe) }) }, settings: { ...results.settings, untimed: [...untimed].sort(), watching: flag("watch") && [option("watch-edits", ""), option("watch-rounds", "1"), option("watch-also", "")], trial: flag("trial") } };
	if (!flag("prepare")) series = openSeries(path.join(WORK, "series", name), identity(of));
} catch (e) {
	fail(e.message);
}
const runner = execFileSync("git", ["describe", "--always", "--dirty"], { cwd: BENCH, encoding: "utf8" }).trim();
// The kinds of turns of each size, in their order.
const kinds = [...scenarios, ...(flag("watch") ? variants.map(v => `watch-${v}`) : []), ...(flag("afresh") ? ["afresh"] : []), ...(flag("lune") ? ["lune"] : [])];
// Turns that were not taken, or taken and not to be kept.
const missing = [];

// The project the fixed program builds: always the medium game, so that its times can be told apart from noise.
const steadyDir = path.join(WORK, "steady");
if (steadyExe && series && sizes.some(size => scenarios.some(k => !series.has(size, k)))) {
	const generated = path.join(WORK, "generated", "steady");
	generate({ size: "medium", seed, out: generated });
	assemble({ dir: steadyDir, stack: STEADY_STACK, variant: "plain", generated });
}

for (const size of sizes) {
	const open = kinds.filter(k => !series?.has(size, k) && (now.includes(k) || !scenarios.includes(k)));
	log(`size ${size}: ${flag("prepare") ? "what is not timed" : open.length === 0 ? "all turns are there" : `to take: ${open.join(", ")}`}`);
	if (open.length === 0) continue;
	const generated = path.join(WORK, "generated", size);
	const made = generate({ size, seed, out: generated });
	const sizeResult = { generator: made };

	// Projects, one per compiler and variant, each with its own copy of the source.
	const projects = {};
	for (const variant of variants) {
		for (const c of inVariant(variant)) {
			const dir = path.join(WORK, size, variant, c.id);
			assemble({ dir, stack: c.stack, variant, generated });
			projects[`${variant}/${c.id}`] = dir;
		}
	}
	const sample = variant => projects[Object.keys(projects).find(k => k.startsWith(`${variant}/`))];
	const graphs = variants.map(v => importGraph(sample(v)));
	const edits = pickEdits(graphs);
	sizeResult.edits = edits;
	sizeResult.files = Object.fromEntries(variants.map(v => [v, sourceFiles(sample(v)).length]));
	log(`  files: ${JSON.stringify(sizeResult.files)}; leaf ${edits.leaf} (${edits.leafDependents} dependents), hub ${edits.hub} (${edits.hubImporters} importers)`);
	// All variants take their turns in the same rounds: what builds Flamework 1 is compared with what builds 2.
	const games = [];
	for (const variant of variants) {
		const compilers = inVariant(variant);
		const originals = {};
		for (const c of compilers) {
			const dir = projects[`${variant}/${c.id}`];
			originals[c.id] = Object.fromEntries([edits.leaf, edits.hub].map(f => [f, fs.readFileSync(path.join(dir, "src", f), "utf8")]));
		}
		// The state of the source in run `r` of a scenario: every run edits, so that none finds its work done.
		const stateOf = (scenario, r) => ({
			leaf: scenario === "leaf" ? (r % 2) + 1 : 0,
			hub: scenario === "hub" || scenario === "hubType" ? (r % 2) + 1 : 0,
			typed: scenario === "hubType",
		});
		const state = stateOf("full", 0);
		const key = () => `leaf${state.leaf}-hub${state.hub}${state.typed ? "t" : ""}`;
		const refSnapshots = new Map();
		const ownOf = new Map();
		const own = c => ownOf.get(c.id) ?? ownOf.set(c.id, c.own?.(variant) ?? {}).get(c.id);
		const setState = (c, leaf, hub) => {
			const dir = projects[`${variant}/${c.id}`];
			applyEdit(dir, edits.leaf, leaf, originals[c.id][edits.leaf]);
			applyEdit(dir, edits.hub, hub, originals[c.id][edits.hub], state.typed);
		};

		const buildOnce = async (c, scenario, step = "") => {
			const dir = projects[`${variant}/${c.id}`];
			if (scenario === "full") clean(dir, c.stack, variant);
			const { file, args: a } = c.build(dir);
			const before = load().one;
			const m = await measure(file, a, { cwd: dir });
			const texts = outputs(dir);
			const all = hashes(texts);
			const out = luauOnly(all);
			if (!c.reference) refSnapshots.set(`${c.id}|${step}`, { files: all, texts });
			const text = m.stdout + "\n" + m.stderr;
			const build = {
				scenario,
				state: key(),
				code: m.code,
				wall: m.wall,
				cpu: m.cpu,
				rss: m.rss,
				cgroupPeak: m.cgroupPeak,
				others: m.others,
				window: m.window,
				load: before,
				luauFiles: Object.keys(out).length,
				check: undefined,
				problemFiles: m.code === 0 ? [] : problemFiles(text),
				problems: m.code === 0 ? [] : problems(text),
			};
			// Compared when the round has ended, as the reference may come after it.
			const compared = () => {
				// In a round without its reference, what that wrote last for the same edit after the same edit.
				const [, round] = step.split("|");
				const want = c.reference && (refSnapshots.get(`${c.reference}|${step}`) ?? refSnapshots.get(`${c.reference}|${scenario}|${lastLike(Number(round))}`));
				if (!want) return;
				const expected = withOwn(want, own(c));
				build.check = compare(all, expected.files, { gotTexts: texts, wantTexts: expected.texts, own: expected.own, divergences: c.divergences });
			};
			return { build, compared };
		};

		// First what the untimed compilers write, so that nothing waits for them later. They go through the
		// same edits in the same order as the timed ones: with Flamework, what roblox-ts writes after an
		// edit can depend on the builds before it.
		const kept = {};
		for (const c of compilers.filter(c => untimed.has(c.id))) {
			const dir = projects[`${variant}/${c.id}`];
			const enter = s => {
				Object.assign(state, s);
				setState(c, state.leaf, state.hub);
			};
			const steps = [{ step: "full|0", scenario: "full", state: stateOf("full", 0) }];
			for (const scenario of scenarios.filter(s => s !== "full")) {
				for (let r = 0; r < runs; r++) steps.push({ step: `${scenario}|${r}`, scenario, state: stateOf(scenario, r) });
				if (scenario !== "noop") steps.push({ step: "settle", scenario: "settle", state: stateOf("full", 0) });
			}
			const names = steps.map(s => {
				enter(s.state);
				clean(dir, c.stack, variant);
				return [s.step, referenceName(c, dir)];
			});
			const name = chainName(names);
			let chain = loadReference(name);
			const made = !chain;
			if (!chain) {
				chain = { steps: {}, texts: {} };
				await slot("build", `${variant} ${c.id}, what the others are compared with`, async () => {
					for (const s of steps) {
						enter(s.state);
						const { build: built } = await buildOnce(c, s.scenario, s.step);
						if (built.code !== 0 || built.luauFiles === 0) fail(`${c.id} did not build ${size} ${variant} ${s.step}: ${built.problems.join("\n")}`);
						log(`  ${variant} ${c.id} ${s.step}: ${built.wall.toFixed(0)} s, not a timing`);
						if (s.step === "settle") continue;
						const { files, texts } = refSnapshots.get(`${c.id}|${s.step}`);
						chain.steps[s.step] = files;
						for (const [file, h] of Object.entries(files)) chain.texts[h] = texts[file];
					}
				});
				chain.made = new Date().toISOString();
				saveReference(name, chain);
			}
			for (const [step, files] of Object.entries(chain.steps)) {
				refSnapshots.set(`${c.id}|${step}`, { files, texts: Object.fromEntries(Object.entries(files).map(([file, h]) => [file, chain.texts[h]])) });
			}
			// Every full build starts from nothing, from one source. A build made again in a round after the usual
			// ones is compared with the last kept one of the same edit after the same edit before it.
			for (let r = 1; r < ROUNDS; r++) refSnapshots.set(`${c.id}|full|${r}`, refSnapshots.get(`${c.id}|full|0`));
			for (const scenario of scenarios.filter(s => s !== "full")) {
				for (let r = runs; r < ROUNDS; r++) refSnapshots.set(`${c.id}|${scenario}|${r}`, refSnapshots.get(`${c.id}|${scenario}|${lastLike(r)}`));
			}
			kept[c.id] = { name, made: chain.made, steps: Object.keys(chain.steps).length };
			log(`  ${variant} ${c.id}: not timed, ${kept[c.id].steps} outputs to compare with, ${made ? "made now" : `of ${chain.made}`} (${name.slice(0, 12)})`);
		}
		Object.assign(state, stateOf("full", 0));
		games.push({ variant, compilers, originals, stateOf, state, setState, buildOnce, kept });
	}
	if (flag("prepare")) continue;

	const about = { ...sizeResult, kept: Object.fromEntries(games.map(g => [g.variant, g.kept])) };
	const timedOnes = g => g.compilers.filter(c => !untimed.has(c.id));
	// What a turn begins with: every project built from the original source. Not timed, so four at a time. A full build
	// begins from nothing, so there it only brings what the others read into memory: roblox-ts would take minutes.
	const settle = async scenario => {
		const began = new Map();
		const buildAll = async state => {
			const todo = games.flatMap(g => {
				Object.assign(g.state, state(g));
				return timedOnes(g).filter(c => scenario !== "full" || c.reference).map(c => ({ g, c }));
			});
			const worker = async () => {
				for (let next; (next = todo.shift()); ) {
					const { g, c } = next;
					g.setState(c, g.state.leaf, g.state.hub);
					began.set(`${g.variant} ${c.id}`, Date.now());
					const { build } = await g.buildOnce(c, "settle", "settle");
					if (build.code !== 0) log(`  ${g.variant} ${c.id}: exit ${build.code}, ${build.luauFiles} Luau files, not a timing`);
				}
			};
			await Promise.all([worker(), worker(), worker(), worker()]);
		};
		await buildAll(g => g.stateOf("full", 0));
		if (scenario !== "noop") return undefined;
		// A build with nothing to do depends on what the one before it left (lib/folder.mjs). So every program gets the same: once all that it wrote is old
		// enough, the leaf is edited and built, and taken back and built.
		await new Promise(done => setTimeout(done, SETTLED + 500));
		await buildAll(g => g.stateOf("leaf", 0));
		await buildAll(g => g.stateOf("full", 0));
		return Object.fromEntries(games.map(g => [g.variant, Object.fromEntries(timedOnes(g).map(c => [c.id, stateOfFolder(projects[`${g.variant}/${c.id}`], began.get(`${g.variant} ${c.id}`))]))]));
	};

	// One turn of the machine for each kind of build: its rounds, with the compilers of all variants in random order.
	for (const scenario of scenarios.filter(k => open.includes(k))) {
		// A compiler may be timed in some scenarios only (Bloodmoon --cores 1: the full build).
		const all = g => timedOnes(g).filter(c => !c.scenarios || c.scenarios.includes(scenario));
		for (let attempt = 1; attempt <= TRIES; attempt++) {
			const timed = Object.fromEntries(games.map(g => [g.variant, Object.fromEntries(all(g).map(c => [c.id, []]))]));
			const counted = (g, c) => timed[g.variant][c.id].filter(b => !b.disturbed).length;
			const enough = (g, c) => counted(g, c) >= wanted(c);
			const turn = await slot("measure", `${size} ${scenario}`, async () => {
				const began = Date.now();
				const turn = { ...about, size, kind: scenario, runner, started: new Date().toISOString(), load: { before: load() }, steady: [] };
				const folders = await settle(scenario);
				if (folders) turn.folders = folders;
				if (steadyExe) turn.steady.push(await steady({ exe: steadyExe, dir: steadyDir }));
				for (let r = 0, longest = 0, from = Date.now(); r < ROUNDS && Date.now() - began + longest < LONGEST; r++) {
					// After the usual rounds only those go on that miss builds. None pauses for a round: an edit would then find its work done.
					const here = games.flatMap(g => all(g).filter(c => r < runs || !enough(g, c)).map(c => ({ g, c })));
					if (here.length === 0) break;
					for (let i = here.length - 1; i > 0; i--) {
						const j = Math.floor(Math.random() * (i + 1));
						[here[i], here[j]] = [here[j], here[i]];
					}
					for (const g of games) Object.assign(g.state, g.stateOf(scenario, r));
					const round = [];
					for (const { g, c } of here) {
						g.setState(c, g.state.leaf, g.state.hub);
						const before = programs();
						const done = await g.buildOnce(c, scenario, `${scenario}|${r}`);
						if (disturbed(done.build) && !flag("trial")) {
							done.build.disturbed = true;
							log(`  ${g.variant} ${c.id} ${scenario}: others used ${during([done.build]).toFixed(2)} cores: ${busiestBetween(before, programs()).join("; ")}`);
						}
						done.build.round = r + 1;
						timed[g.variant][c.id].push(done.build);
						round.push({ ...done, id: `${g.variant} ${c.id}` });
					}
					for (const { compared } of round) compared();
					log(`  ${size} ${scenario} round ${r + 1}: ${round.map(({ id, build: b }) => `${id} ${b.wall.toFixed(2)}s${b.disturbed ? " (disturbed)" : ""}`).join(", ")}`);
					longest = Math.max(longest, Date.now() - from);
					from = Date.now();
					// Another program is at work that will not end soon: the machine is for who comes next.
					if (r === 1 && Object.values(timed).every(v => Object.values(v).every(builds => builds.every(b => b.disturbed)))) break;
				}
				if (steadyExe) turn.steady.push(await steady({ exe: steadyExe, dir: steadyDir }));
				return { ...turn, load: { ...turn.load, after: load() }, finished: new Date().toISOString(), timed };
			});
			const why = games.flatMap(g => all(g).filter(c => !enough(g, c)).map(c => `only ${counted(g, c)} of ${wanted(c)} builds of ${g.variant} ${c.id} on a quiet machine`));
			if (turn.steady.length > 0 && Math.max(drift(turn.steady, "wall"), drift(turn.steady, "cpu")) > TENTH) why.push("the machine did not keep its speed, by the fixed program");
			const keep = why.length === 0 || flag("trial");
			if (keep) series.save(size, scenario, turn);
			else series.discard(size, scenario, { ...turn, why });
			if (turn.steady.length > 0) log(`  ${size} ${scenario}: the fixed program took ${turn.steady.map(p => `${p.wall.toFixed(3)} s (CPU ${p.cpu.toFixed(3)} s)`).join(", then ")}`);
			log(`  ${size} ${scenario}: ${keep ? "kept" : `not kept: ${why.join("; ")}`}, ${((new Date(turn.finished) - new Date(turn.started)) / 60000).toFixed(1)} minutes`);
			if (keep) break;
			if (attempt === TRIES) missing.push(`${size} ${scenario}: ${why.join("; ")}`);
		}
	}

	const turnOf = (kind, more) => ({ ...about, size, kind, runner, ...more, finished: new Date().toISOString() });
	for (const { variant, compilers, originals } of games) {
		if (!open.includes(`watch-${variant}`)) continue;
		const [started, before] = [new Date().toISOString(), load()];
		const edited = list("watch-edits", "leaf,hub,hubType");
		const also = list("watch-also", "");
		const watchers = compilers.filter(c => c.watch && (!untimed.has(c.id) || also.includes(c.id))).map(c => ({ c, kinds: untimed.has(c.id) ? ["leaf"] : edited }));
		const watch = await watchRuns({ watchers, projects, variant, edits, runs, rounds: Number(option("watch-rounds", "1")), originals, slot });
		series.save(size, `watch-${variant}`, turnOf(`watch-${variant}`, { started, load: { before, after: load() }, watch }));
	}
	// What a compiler with a reference leaves after each kind of edit against what it writes for the same source from nothing. Not timed, and only when every
	// timed turn of the size is there, so that it comes between none. The check with roblox-ts sees that the two agree build by build; here a build that
	// skipped a file shows. It tells and does not decide: with Flamework roblox-ts itself may write something else after an edit than from nothing.
	if (open.includes("afresh") && scenarios.every(k => series.has(size, k))) {
		const [started, before] = [new Date().toISOString(), load()];
		const found = {};
		await slot("build", `${size}, builds after an edit against builds from nothing`, async () => {
			for (const scenario of scenarios.filter(k => k !== "full" && k !== "noop")) {
				await settle("full");
				for (const g of games) {
					for (const c of timedOnes(g).filter(c => c.reference && (!c.scenarios || c.scenarios.includes(scenario)))) {
						const dir = projects[`${g.variant}/${c.id}`];
						const codes = [];
						for (const r of [0, 1]) {
							Object.assign(g.state, g.stateOf(scenario, r));
							g.setState(c, g.state.leaf, g.state.hub);
							codes.push((await g.buildOnce(c, scenario, "afresh")).build.code);
						}
						const later = hashes(outputs(dir));
						codes.push((await g.buildOnce(c, "full", "afresh")).build.code);
						const fresh = hashes(outputs(dir));
						const files = [...new Set([...Object.keys(later), ...Object.keys(fresh)])].filter(f => later[f] !== fresh[f]).sort();
						((found[scenario] ??= {})[g.variant] ??= {})[c.id] = { codes, files: Object.keys(fresh).length, different: files.length, first: files.slice(0, 10) };
						log(`  ${size} ${g.variant} ${c.id}: after ${scenario} ${files.length} of ${Object.keys(fresh).length} files are not what a build from nothing writes${files.length ? `: ${files.slice(0, 5).join(", ")}` : ""}${codes.some(Boolean) ? `, exit ${codes.join(", ")}` : ""}`);
					}
				}
			}
		});
		series.save(size, "afresh", turnOf("afresh", { started, load: { before, after: load() }, found }));
	}
	if (open.includes("lune")) {
		const [started, before] = [new Date().toISOString(), load()];
		// The watchers leave a project as they last built it, from the original source.
		const lune = await slot("build", "Lune", async () => Object.fromEntries(games.map(g => [g.variant, Object.fromEntries(timedOnes(g).map(c => [c.id, runLune(projects[`${g.variant}/${c.id}`])]))])));
		series.save(size, "lune", turnOf("lune", { started, load: { before, after: load() }, lune }));
	}
}

if (flag("prepare")) process.exit(0);
const later = sizes.flatMap(size => kinds.filter(k => !series.has(size, k)).map(k => `${size} ${k}`));
if (missing.length === 0 && later.length > 0) {
	log(`these turns are there; not taken yet: ${later.join(", ")}`);
	process.exit(0);
}
if (missing.length > 0) {
	fail(`Not every turn is there. The same command again goes on with them:\n${missing.join("\n")}`);
}

// All turns are there: the results are made of their files alone.
if (steadyExe) results.steady = { program: programOf(steadyExe), size: "medium" };
for (const size of sizes) {
	const turns = kinds.map(k => series.load(size, k));
	const { generator, edits, files, kept } = turns[0];
	const afresh = turns.find(t => t.kind === "afresh")?.found;
	const sizeResult = (results.sizes[size] = { generator, edits, files, ...(afresh && { afresh }), variants: {} });
	for (const variant of variants) {
		const vr = (sizeResult.variants[variant] = {});
		for (const c of inVariant(variant)) {
			const entry = (vr[c.id] = { reference: c.reference, scenarios: {}, ...(untimed.has(c.id) && { untimed: true, kept: kept[variant][c.id] }) });
			for (const { kind, timed } of turns) {
				const made = timed?.[variant]?.[c.id];
				if (!made) continue;
				// The first quiet builds count, as many as asked for; every build has to be right.
				const list = made.filter(b => !b.disturbed).slice(0, wanted(c));
				const ok = made.every(r => r.code === 0);
				const checks = made.map(r => r.check).filter(Boolean);
				const right = c.reference ? checks.length === made.length && checks.every(k => k.unexplained === 0 && k.missing === 0) : ok;
				entry.scenarios[kind] = {
					complete: ok,
					right,
					wall: summary(list.map(r => r.wall)),
					cpu: summary(list.map(r => r.cpu)),
					rss: summary(list.map(r => r.rss)),
					cgroupPeak: summary(list.map(r => r.cgroupPeak)),
					load: summary(list.map(r => r.load)),
					others: during(list),
					again: made.filter(b => b.disturbed).length,
					check: checks.at(-1),
					runs: made,
				};
			}
			const lune = turns.find(t => t.kind === "lune")?.lune[variant]?.[c.id];
			if (lune) entry.lune = lune;
		}
		const watch = turns.find(t => t.kind === `watch-${variant}`)?.watch;
		if (watch) vr.watch = watch;
	}
	for (const { kind, started, finished, load, steady, runner, timed, folders } of turns) {
		const each = Object.values(timed ?? {}).flatMap(v => Object.values(v));
		const others = each.length > 0 ? Math.max(0, ...each.map(builds => during(builds.filter(b => !b.disturbed)) ?? 0)) : undefined;
		results.turns.push({ size, kind, started, finished, load, steady, runner, folders, others, builds: each.flat().length, again: each.flat().filter(b => b.disturbed).length });
	}
}
results.started = results.turns.map(t => t.started).sort()[0];
results.finished = results.turns.map(t => t.finished).sort().at(-1);
delete results.machine.load;
results.machine.others = { limit: LIMIT, during: Math.max(0, ...results.turns.map(t => t.others ?? 0)), builds: results.turns.reduce((n, t) => n + t.builds, 0), again: results.turns.reduce((n, t) => n + t.again, 0) };
results.machine.note = quietness(results.machine);
const why = flag("trial") ? ["a trial"] : [];
if (why.length > 0) results.notKept = why;
const dir = path.resolve(why.length > 0 ? path.join(WORK, "not-kept") : (option("results") ?? (chosen.some(c => c.brought) ? path.join(WORK, "results") : path.join(BENCH, "results"))));
fs.mkdirSync(dir, { recursive: true });
const slim = JSON.parse(JSON.stringify(results, (k, v) => (k === "runs" && Array.isArray(v) ? v.map(({ check, ...rest }) => ({ ...rest, check: check && { identical: check.identical, different: check.different, documented: check.documented, unexplained: check.unexplained, missing: check.missing, extra: check.extra, own: check.own } })) : v)));
fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(slim, null, "\t") + "\n");
fs.writeFileSync(path.join(dir, `${name}.md`), writeReport(results));
log(`wrote ${path.relative(process.cwd(), dir) || "."}/${name}.json and ${name}.md`);
