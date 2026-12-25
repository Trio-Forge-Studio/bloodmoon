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
//   --untimed a,b                compilers built only for the output others are compared with, never
//                                timed: once, through the same edits as the others, and kept on disk
//                                for the next series (lib/references.mjs)
//   --prepare                    make the outputs of the --untimed compilers that are missing, and stop
//   --earlier COMMIT             give the --untimed compilers the times they have in the results at
//                                COMMIT, marked as such; refused when the game or the versions differ
//   --slot PATH                  take turns through this machine's queue script (lib/slot.mjs):
//                                the warm-ups, each scenario (its rounds) and each round of watch mode
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { BENCH, STACKS, VARIANTS, assemble, sourceFiles, writeFlameworkBuild } from "./lib/assemble.mjs";
import { COMPILERS, byId } from "./lib/compilers.mjs";
import { measure } from "./lib/measure.mjs";
import { hashes, outputs, compare, luauOnly } from "./lib/compare.mjs";
import { importGraph, pickEdits, applyEdit } from "./lib/graph.mjs";
import { machine, load, busiest } from "./lib/machine.mjs";
import { generate, SIZES } from "./generator/generate.mjs";
import { runLune } from "./lune/run.mjs";
import { watchRuns } from "./lib/watch.mjs";
import { writeReport } from "./lib/report.mjs";
import { slots } from "./lib/slot.mjs";
import { chainName, earlierTimes, gameCommit, loadReference, referenceName, saveReference } from "./lib/references.mjs";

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
const scenarios = list("scenarios", "full,noop,leaf,hub,hubType");
const seed = Number(option("seed", "1"));
const WORK = path.join(BENCH, "work");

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

const log = (...m) => console.log(`[${new Date().toISOString().slice(11, 19)}]`, ...m);
const slot = slots(option("slot"), log);

// 1. What is pinned.
if (!flag("no-install")) {
	for (const stack of new Set(chosen.map(c => c.stack))) {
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
	// Asked for now, so that times of something else stop the series before it begins.
	const earlier = {};
	if (option("earlier")) {
		for (const variant of variants) {
			for (const c of inVariant(variant).filter(c => untimed.has(c.id))) earlier[`${size}/${variant}/${c.id}`] = earlierTimes(option("earlier"), { size, variant, c, edits, seed });
		}
	}
	log(`  files: ${JSON.stringify(sizeResult.files)}; leaf ${edits.leaf} (${edits.leafDependents} dependents), hub ${edits.hub} (${edits.hubImporters} importers)`);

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
			// Every full build starts from nothing, from one source.
			for (let r = 1; r < runs; r++) refSnapshots.set(`${c.id}|full|${r}`, refSnapshots.get(`${c.id}|full|0`));
			kept[c.id] = { name, made: chain.made, steps: Object.keys(chain.steps).length };
			log(`  ${variant} ${c.id}: not timed, ${kept[c.id].steps} outputs to compare with, ${made ? "made now" : `of ${chain.made}`} (${name.slice(0, 12)})`);
		}
		if (flag("prepare")) continue;
		Object.assign(state, stateOf("full", 0));

		// A cold build of each, not timed, which also gives the first comparison.
		const warm = {};
		await slot("measure", `${variant} warm-ups`, async () => {
			for (const c of compilers.filter(c => !untimed.has(c.id))) {
				setState(c, 0, 0);
				warm[c.id] = await buildOnce(c, "full", "full|0");
				log(`  ${variant} ${c.id}: warm-up ${warm[c.id].wall.toFixed(2)}s exit ${warm[c.id].code}, ${warm[c.id].luauFiles} Luau files`);
			}
		});

		// One turn of the machine for each scenario: its rounds, interleaved, and the way back.
		const timed = Object.fromEntries(compilers.map(c => [c.id, {}]));
		for (const scenario of scenarios) {
			// A compiler may be timed in some scenarios only (Bloodmoon --cores 1: the full build).
			const here = compilers.filter(c => !untimed.has(c.id) && (!c.scenarios || c.scenarios.includes(scenario)));
			await slot("measure", `${variant} ${scenario}`, async () => {
				for (let r = 0; r < runs; r++) {
					Object.assign(state, stateOf(scenario, r));
					for (const c of here) {
						setState(c, state.leaf, state.hub);
						const result = await buildOnce(c, scenario, `${scenario}|${r}`);
						(timed[c.id][scenario] ??= []).push(result);
					}
					log(`  ${variant} ${scenario} run ${r + 1}/${runs}: ${here.map(c => `${c.id} ${timed[c.id][scenario].at(-1).wall.toFixed(2)}s`).join(", ")}`);
				}
				// Back to the original source, built, before the next scenario.
				if (scenario === "leaf" || scenario === "hub" || scenario === "hubType") {
					Object.assign(state, stateOf("full", 0));
					for (const c of here) {
						setState(c, 0, 0);
						await buildOnce(c, "settle");
					}
				}
			});
		}

		for (const c of compilers) {
			const entry = (vr[c.id] = { reference: c.reference, warmup: warm[c.id], scenarios: {}, ...(untimed.has(c.id) && { untimed: true, kept: kept[c.id], earlier: earlier[`${size}/${variant}/${c.id}`] }) });
			for (const [scenario, list] of Object.entries(timed[c.id])) {
				const ok = list.every(r => r.code === 0);
				const checks = list.map(r => r.check).filter(Boolean);
				const right = c.reference ? checks.length === list.length && checks.every(k => k.unexplained === 0 && k.missing === 0) : ok;
				entry.scenarios[scenario] = {
					complete: ok,
					right,
					wall: summary(list.map(r => r.wall)),
					cpu: summary(list.map(r => r.cpu)),
					rss: summary(list.map(r => r.rss)),
					cgroupPeak: summary(list.map(r => r.cgroupPeak)),
					load: summary(list.map(r => r.load)),
					check: checks.at(-1),
					runs: list,
				};
			}
			if (flag("lune") && !untimed.has(c.id)) entry.lune = runLune(projects[`${variant}/${c.id}`]);
		}
		if (flag("watch")) {
			const kinds = list("watch-edits", "leaf,hub,hubType");
			const also = list("watch-also", "");
			const watchers = compilers
				.filter(c => c.watch && (!untimed.has(c.id) || also.includes(c.id)))
				.map(c => ({ c, kinds: untimed.has(c.id) ? ["leaf"] : kinds }));
			vr.watch = await watchRuns({ watchers, projects, variant, edits, runs, rounds: Number(option("watch-rounds", "1")), originals, slot });
		}
	}
	results.machine.loadAfter = load();
	results.machine.busiestAfter = busiest();
}

if (flag("prepare")) process.exit(0);
results.finished = new Date().toISOString();
const name = option("out", `${results.started.slice(0, 10)}-${sizes.join("-")}`);
const dir = path.join(BENCH, "results");
fs.mkdirSync(dir, { recursive: true });
const slim = JSON.parse(JSON.stringify(results, (k, v) => (k === "runs" && Array.isArray(v) ? v.map(({ check, ...rest }) => ({ ...rest, check: check && { identical: check.identical, different: check.different, documented: check.documented, unexplained: check.unexplained, missing: check.missing, extra: check.extra } })) : v)));
fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(slim, null, "\t") + "\n");
fs.writeFileSync(path.join(dir, `${name}.md`), writeReport(results));
log(`wrote results/${name}.json and results/${name}.md`);
