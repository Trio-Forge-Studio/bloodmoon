// node benchmark/run.mjs [options]
//
// Installs what is pinned, builds each variant of the benchmark game with each compiler, checks
// the Luau against the roblox-ts version each compiler follows, and writes the results to
// benchmark/results as JSON and Markdown.
//
//   --sizes small,medium,large   which sizes of the game (default: small)
//   --compilers a,b              ids from lib/compilers.mjs (default: all but the optional); their references are added
//   --variants plain,...         plain, flamework-v1, flamework-v2 (default: every one a compiler builds)
//   --scenarios full,noop,leaf,hub,hubType   (default: all five; hubType changes the hub's types too)
//   --runs N                     timed runs of each scenario, interleaved across compilers (default: 5)
//   --watch                      also time watch mode, for the compilers that have one
//   --watch-edits leaf,hub,hubType   the edits timed in watch mode (default: all three)
//   --watch-rounds N             start the watchers N times, with the leaf edits each time (default: 1)
//   --watch-also a,b             of the --untimed compilers, those to time in watch mode, leaf only
//   --lune                       also run the startup of each build in Lune
//   --no-install                 do not install or build anything missing
//   --seed N                     the generator's seed (default: 1)
//   --out NAME                   name of the result files (default: the date and sizes)
//   --trial                      not for benchmark/results: on a machine that need not be quiet (lib/quiet.mjs) or
//                                keep its speed (lib/steady.mjs). The files go to benchmark/work/not-kept
//   --untimed a,b                compilers built only for the output others are compared with, never
//                                timed: once, through the same edits as the others, and kept on disk
//                                for the next series (lib/references.mjs)
//   --prepare                    make the outputs of the --untimed compilers that are missing, and stop
//   --steady PATH                the fixed program that tells whether the machine kept its speed, a Bloodmoon
//                                (default: the one that is timed; lib/steady.mjs)
//   --slot PATH                  take turns through this machine's queue script (lib/slot.mjs):
//                                the warm-ups, each scenario (its rounds) and each round of watch mode
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { BENCH, STACKS, VARIANTS, assemble, sourceFiles, writeFlameworkBuild } from "./lib/assemble.mjs";
import { BLOODMOON_EXE, COMPILERS, byId } from "./lib/compilers.mjs";
import { measure } from "./lib/measure.mjs";
import { hashes, outputs, compare, luauOnly } from "./lib/compare.mjs";
import { importGraph, pickEdits, applyEdit } from "./lib/graph.mjs";
import { machine, load } from "./lib/machine.mjs";
import { generate, SIZES } from "./generator/generate.mjs";
import { runLune } from "./lune/run.mjs";
import { LIMIT, busiestBetween, disturbed, during, programs, sample } from "./lib/quiet.mjs";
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
const list = (name, fallback) => (option(name) ?? fallback).split(",").filter(Boolean);
const untimed = new Set(list("untimed", ""));

const sizes = list("sizes", "small");
const runs = Number(option("runs", "5"));
// Rounds of a scenario at most, when builds are made again because the machine was not quiet (lib/quiet.mjs).
const ROUNDS = runs + 10;
const scenarios = list("scenarios", "full,noop,leaf,hub,hubType");
const seed = Number(option("seed", "1"));
// The last of the usual rounds with the same edit as round `r`, after the same edit: an edit goes back and forth, and
// before round 0 there was none.
const lastLike = r => runs - 1 - ((r - runs + 1) % 2);
const WORK = path.join(BENCH, "work");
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
		if (!fs.existsSync(path.join(STACKS, stack, "node_modules"))) {
			log(`installing the ${stack} stack`);
			execFileSync("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: path.join(STACKS, stack), stdio: "inherit" });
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
let fixed;

const versions = Object.fromEntries(chosen.map(c => [c.id, { label: c.label, ...c.version() }]));
const results = {
	started: new Date().toISOString(),
	machine: machine(),
	game: gameCommit(),
	versions,
	settings: { sizes, runs, scenarios, seed, variants, compilers: chosen.map(c => c.id), slot: Boolean(option("slot")), watch: "together" },
	sizes: {},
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

const missing = [];
// Asked before anything is built, so that a busy machine costs no series.
if (!flag("prepare")) {
	results.machine.others = { limit: LIMIT, before: await sample(flag("trial") ? 5 : 20) };
	log(`other programs use ${results.machine.others.before.toFixed(2)} cores, load ${load().one.toFixed(2)}`);
	if (results.machine.others.before > LIMIT && !flag("trial")) fail(`Too busy for a series to keep: at most ${LIMIT} cores (lib/quiet.mjs). --trial takes one that is not kept.`);
}

for (const size of sizes) {
	log(`size ${size}`);
	const generated = path.join(WORK, "generated", size);
	const made = generate({ size, seed, out: generated });
	const sizeResult = (results.sizes[size] = { generator: made, variants: {} });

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
	if (steadyExe && !fixed && !flag("prepare")) {
		const dir = path.join(WORK, size, "steady");
		assemble({ dir, stack: STEADY_STACK, variant: "plain", generated });
		fixed = await steady({ exe: steadyExe, dir, slot, log });
		results.steady = { program: programOf(steadyExe), size, points: fixed.points };
		await fixed.at("the beginning");
	} else await fixed?.at(`before ${size}`);

	// All variants take their turns in the same rounds: what builds Flamework 1 is compared with what builds 2.
	const games = [];
	for (const variant of variants) {
		const compilers = inVariant(variant);
		const vr = (sizeResult.variants[variant] = {});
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
			let check;
			if (c.reference) {
				const want = refSnapshots.get(`${c.reference}|${step}`);
				check = want ? compare(all, want.files, { gotTexts: texts, wantTexts: want.texts, divergences: c.divergences }) : undefined;
			} else {
				refSnapshots.set(`${c.id}|${step}`, { files: all, texts });
			}
			const text = m.stdout + "\n" + m.stderr;
			return {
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
				check,
				problemFiles: m.code === 0 ? [] : problemFiles(text),
				problems: m.code === 0 ? [] : problems(text),
			};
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
						const built = await buildOnce(c, s.scenario, s.step);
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
		games.push({ variant, compilers, vr, originals, stateOf, state, setState, buildOnce, kept, warm: {}, timed: Object.fromEntries(compilers.map(c => [c.id, {}])) });
	}
	if (flag("prepare")) continue;

	// A cold build of each, not timed, which also gives the first comparison.
	await slot("measure", "warm-ups", async () => {
		for (const { variant, compilers, warm, setState, buildOnce } of games) {
			for (const c of compilers.filter(c => !untimed.has(c.id))) {
				setState(c, 0, 0);
				warm[c.id] = await buildOnce(c, "full", "full|0");
				log(`  ${variant} ${c.id}: warm-up ${warm[c.id].wall.toFixed(2)}s exit ${warm[c.id].code}, ${warm[c.id].luauFiles} Luau files`);
			}
		}
	});

	// One turn of the machine for each scenario: its rounds, interleaved, and the way back.
	for (const [i, scenario] of scenarios.entries()) {
		if (i > 0 && i === Math.ceil(scenarios.length / 2)) await fixed?.at(`${size}, before ${scenario}`);
		// A compiler may be timed in some scenarios only (Bloodmoon --cores 1: the full build). The references
		// come first, as the others are compared with them; the others in another order each round.
		const all = g => g.compilers.filter(c => !untimed.has(c.id) && (!c.scenarios || c.scenarios.includes(scenario)));
		const counted = (g, c) => (g.timed[c.id][scenario] ?? []).filter(b => !b.disturbed).length;
		// After the usual rounds only those go on that miss builds of a quiet machine, with their references.
		const turns = (g, r) => {
			const missing = flag("trial") ? [] : all(g).filter(c => counted(g, c) < runs);
			const here = r < runs ? all(g) : all(g).filter(c => missing.includes(c) || missing.some(m => m.reference === c.id));
			const others = here.filter(c => c.reference);
			return [...here.filter(c => !c.reference), ...(r % 2 ? others.reverse() : others)];
		};
		await slot("measure", scenario, async () => {
			for (let r = 0; r < ROUNDS; r++) {
				for (const g of games) {
					const here = turns(g, r);
					if (here.length === 0) continue;
					Object.assign(g.state, g.stateOf(scenario, r));
					for (const c of here) {
						g.setState(c, g.state.leaf, g.state.hub);
						const before = programs();
						const build = await g.buildOnce(c, scenario, `${scenario}|${r}`);
						if (disturbed(build) && !flag("trial")) {
							build.disturbed = true;
							log(`  ${g.variant} ${c.id} ${scenario}: others used ${during([build]).toFixed(2)} cores: ${busiestBetween(before, programs()).join("; ")}`);
						}
						(g.timed[c.id][scenario] ??= []).push(build);
					}
					log(`  ${g.variant} ${scenario} round ${r + 1}: ${here.map(c => [c.id, g.timed[c.id][scenario].at(-1)]).map(([id, b]) => `${id} ${b.wall.toFixed(2)}s${b.disturbed ? " (disturbed)" : ""}`).join(", ")}`);
				}
			}
			// Back to the original source, built, before the next scenario.
			if (scenario === "leaf" || scenario === "hub" || scenario === "hubType") {
				for (const g of games) {
					Object.assign(g.state, g.stateOf("full", 0));
					for (const c of all(g)) {
						g.setState(c, 0, 0);
						await g.buildOnce(c, "settle");
					}
				}
			}
		});
	}

	for (const { variant, compilers, vr, originals, kept, warm, timed } of games) {
		for (const c of compilers) {
			const entry = (vr[c.id] = { reference: c.reference, warmup: warm[c.id], scenarios: {}, ...(untimed.has(c.id) && { untimed: true, kept: kept[c.id] }) });
			for (const [scenario, made] of Object.entries(timed[c.id])) {
				// The first quiet builds count, as many as asked for; every build has to be right.
				const list = made.filter(b => !b.disturbed).slice(0, runs);
				const again = made.filter(b => b.disturbed).length;
				if (list.length < runs) missing.push(`only ${list.length} of ${runs} builds of ${size} ${variant} ${c.id} ${scenario} on a quiet machine`);
				if (list.length === 0) continue;
				const ok = made.every(r => r.code === 0);
				const checks = made.map(r => r.check).filter(Boolean);
				const right = c.reference ? checks.length === made.length && checks.every(k => k.unexplained === 0 && k.missing === 0) : ok;
				entry.scenarios[scenario] = {
					complete: ok,
					right,
					wall: summary(list.map(r => r.wall)),
					cpu: summary(list.map(r => r.cpu)),
					rss: summary(list.map(r => r.rss)),
					cgroupPeak: summary(list.map(r => r.cgroupPeak)),
					load: summary(list.map(r => r.load)),
					others: during(list),
					again,
					check: checks.at(-1),
					runs: made,
				};
			}
			if (flag("lune") && !untimed.has(c.id)) entry.lune = runLune(projects[`${variant}/${c.id}`]);
		}
		if (flag("watch")) {
			await fixed?.at(`${size} ${variant}, before watch mode`);
			const kinds = list("watch-edits", "leaf,hub,hubType");
			const also = list("watch-also", "");
			const watchers = compilers
				.filter(c => c.watch && (!untimed.has(c.id) || also.includes(c.id)))
				.map(c => ({ c, kinds: untimed.has(c.id) ? ["leaf"] : kinds }));
			vr.watch = await watchRuns({ watchers, projects, variant, edits, runs, rounds: Number(option("watch-rounds", "1")), originals, slot });
		}
	}
	results.machine.loadAfter = load();
}

if (flag("prepare")) process.exit(0);
await fixed?.at("the end");
results.finished = new Date().toISOString();
const { others } = results.machine;
others.after = await sample(flag("trial") ? 5 : 20);
const rows = Object.entries(results.sizes).flatMap(([size, z]) => Object.entries(z.variants).flatMap(([variant, vr]) => Object.entries(vr).flatMap(([id, e]) => Object.entries(e.scenarios ?? {}).map(([k, r]) => ({ what: `${size} ${variant} ${id} ${k}`, others: r.others, load: r.load })))));
others.during = Math.max(0, ...rows.map(r => r.others ?? 0), ...(fixed?.points.map(p => p.others ?? 0) ?? []));
const everyBuild = Object.values(results.sizes).flatMap(z => Object.values(z.variants).flatMap(vr => Object.values(vr).flatMap(e => Object.values(e.scenarios ?? {}).flatMap(r => r.runs))));
Object.assign(others, { builds: everyBuild.length, again: everyBuild.filter(b => b.disturbed).length });
results.machine.loadDuring = { min: Math.min(...rows.map(r => r.load.min)), max: Math.max(...rows.map(r => r.load.max)) };
results.machine.note = quietness(results.machine);
const why = [...missing];
if (Math.max(others.before, others.after) > LIMIT) why.push(`other programs used ${others.before.toFixed(2)} cores before and ${others.after.toFixed(2)} after`);
if (fixed && Math.max(drift(fixed.points, "wall"), drift(fixed.points, "cpu")) > TENTH) why.push("the machine did not keep its speed, by the fixed program");
if (why.length > 0) results.notKept = why;
const name = option("out", `${results.started.slice(0, 10)}-${sizes.join("-")}`);
const dir = flag("trial") || why.length > 0 ? path.join(WORK, "not-kept") : path.join(BENCH, "results");
fs.mkdirSync(dir, { recursive: true });
const slim = JSON.parse(JSON.stringify(results, (k, v) => (k === "runs" && Array.isArray(v) ? v.map(({ check, ...rest }) => ({ ...rest, check: check && { identical: check.identical, different: check.different, documented: check.documented, unexplained: check.unexplained, missing: check.missing, extra: check.extra } })) : v)));
fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(slim, null, "\t") + "\n");
fs.writeFileSync(path.join(dir, `${name}.md`), writeReport(results));
log(`wrote ${path.relative(BENCH, dir)}/${name}.json and ${name}.md`);
if (why.length > 0) {
	log(`not a series to keep: ${why.join("; ")}`);
	if (!flag("trial")) process.exitCode = 1;
}
