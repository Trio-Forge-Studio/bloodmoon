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
//   --lune                       also run the startup of each build in Lune
//   --no-install                 do not install or build anything missing
//   --seed N                     the generator's seed (default: 1)
//   --out NAME                   name of the result files (default: the date and sizes)
//   --untimed a,b                compilers built only for the output others are compared with: once
//                                for each state of the source, never timed, no watch mode, no Lune
//   --slot PATH                  take turns of a shared machine through this script (bm-slot.sh):
//                                the warm-ups, each scenario (its rounds) and each watcher alone
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { BENCH, STACKS, VARIANTS, assemble, sourceFiles, writeFlameworkBuild } from "./lib/assemble.mjs";
import { COMPILERS, byId } from "./lib/compilers.mjs";
import { measure } from "./lib/measure.mjs";
import { snapshot, outputs, compare, luauOnly } from "./lib/compare.mjs";
import { importGraph, pickEdits, applyEdit } from "./lib/graph.mjs";
import { machine, load, busiest } from "./lib/machine.mjs";
import { generate, SIZES } from "./generator/generate.mjs";
import { runLune } from "./lune/run.mjs";
import { watchRuns } from "./lib/watch.mjs";
import { writeReport } from "./lib/report.mjs";
import { slots } from "./lib/slot.mjs";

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
	versions,
	settings: { sizes, runs, scenarios, seed, variants, compilers: chosen.map(c => c.id), slot: Boolean(option("slot")) },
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
	log(`  files: ${JSON.stringify(sizeResult.files)}; leaf ${edits.leaf} (${edits.leafDependents} dependents), hub ${edits.hub} (${edits.hubImporters} importers)`);

	for (const variant of variants) {
		const compilers = inVariant(variant);
		const vr = (sizeResult.variants[variant] = {});
		const originals = {};
		for (const c of compilers) {
			const dir = projects[`${variant}/${c.id}`];
			originals[c.id] = Object.fromEntries([edits.leaf, edits.hub].map(f => [f, fs.readFileSync(path.join(dir, "src", f), "utf8")]));
		}
		const state = { leaf: 0, hub: 0, typed: false };
		const key = () => `leaf${state.leaf}-hub${state.hub}${state.typed ? "t" : ""}`;
		const refSnapshots = new Map();
		const setState = (c, leaf, hub) => {
			const dir = projects[`${variant}/${c.id}`];
			applyEdit(dir, edits.leaf, leaf, originals[c.id][edits.leaf]);
			applyEdit(dir, edits.hub, hub, originals[c.id][edits.hub], state.typed);
		};

		const buildOnce = async (c, scenario) => {
			const dir = projects[`${variant}/${c.id}`];
			if (scenario === "full") clean(dir, c.stack, variant);
			const { file, args: a } = c.build(dir);
			const before = load().one;
			const m = await measure(file, a, { cwd: dir });
			const texts = outputs(dir);
			const all = snapshot(dir);
			const out = luauOnly(all);
			let check;
			if (c.reference) {
				const want = refSnapshots.get(`${c.reference}|${key()}`);
				check = want ? compare(all, want.files, { gotTexts: texts, wantTexts: want.texts, divergences: c.divergences }) : undefined;
			} else {
				refSnapshots.set(`${c.id}|${key()}`, { files: all, texts });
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

		// A cold build of each, not timed, which also gives the first comparison.
		const warm = {};
		await slot("measure", `${variant} warm-ups`, async () => {
			for (const c of compilers) {
				setState(c, 0, 0);
				warm[c.id] = await buildOnce(c, "full");
				log(`  ${variant} ${c.id}: warm-up ${warm[c.id].wall.toFixed(2)}s exit ${warm[c.id].code}, ${warm[c.id].luauFiles} Luau files`);
			}
		});

		// One turn of the machine for each scenario: its rounds, interleaved, and the way back.
		const timed = Object.fromEntries(compilers.map(c => [c.id, {}]));
		for (const scenario of scenarios) {
			// A compiler may be timed in some scenarios only (Bloodmoon --cores 1: the full build).
			const here = compilers.filter(c => !c.scenarios || c.scenarios.includes(scenario));
			await slot("measure", `${variant} ${scenario}`, async () => {
				for (let r = 0; r < runs; r++) {
					if (scenario === "leaf") state.leaf = (r % 2) + 1;
					if (scenario === "hub" || scenario === "hubType") state.hub = (r % 2) + 1;
					state.typed = scenario === "hubType";
					for (const c of here) {
						// Untimed: its output for this state is all that is wanted of it.
						if (untimed.has(c.id) && refSnapshots.has(`${c.id}|${key()}`)) continue;
						setState(c, state.leaf, state.hub);
						const result = await buildOnce(c, scenario);
						(timed[c.id][scenario] ??= []).push(result);
					}
					log(`  ${variant} ${scenario} run ${r + 1}/${runs}: ${here.filter(c => !untimed.has(c.id)).map(c => `${c.id} ${timed[c.id][scenario].at(-1).wall.toFixed(2)}s`).join(", ")}`);
				}
				// Back to the original source, built, before the next scenario.
				if (scenario === "leaf" || scenario === "hub" || scenario === "hubType") {
					state.leaf = 0;
					state.hub = 0;
					state.typed = false;
					for (const c of here.filter(c => !untimed.has(c.id))) {
						setState(c, 0, 0);
						await buildOnce(c, "settle");
					}
				}
			});
		}

		for (const c of compilers) {
			const entry = (vr[c.id] = { reference: c.reference, warmup: warm[c.id], scenarios: {}, ...(untimed.has(c.id) && { untimed: true }) });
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
		if (flag("watch")) vr.watch = await watchRuns({ compilers: compilers.filter(c => c.watch && !untimed.has(c.id)), projects, variant, edits, runs, originals, slot, kinds: list("watch-edits", "leaf,hub,hubType") });
	}
	results.machine.loadAfter = load();
	results.machine.busiestAfter = busiest();
}

results.finished = new Date().toISOString();
const name = option("out", `${results.started.slice(0, 10)}-${sizes.join("-")}`);
const dir = path.join(BENCH, "results");
fs.mkdirSync(dir, { recursive: true });
const slim = JSON.parse(JSON.stringify(results, (k, v) => (k === "runs" && Array.isArray(v) ? v.map(({ check, ...rest }) => ({ ...rest, check: check && { identical: check.identical, different: check.different, documented: check.documented, unexplained: check.unexplained, missing: check.missing, extra: check.extra } })) : v)));
fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(slim, null, "\t") + "\n");
fs.writeFileSync(path.join(dir, `${name}.md`), writeReport(results));
log(`wrote results/${name}.json and results/${name}.md`);
