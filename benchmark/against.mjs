// What a change gives in seconds: a candidate and `main` in turns, for one kind of build of one game. Two lines answer it, and a third when
// a compiler from a file builds in the same turns.
//
//   node benchmark/against.mjs GAME KIND new=PATH main=PATH [--slot QUEUE] [--save FILE]
//   node benchmark/against.mjs medium-plain full new=./bloodmoon main=../main/bloodmoon
//   node benchmark/against.mjs medium-flamework full a7=PATH a8=PATH a9=PATH a9-1=PATH,--cores,1   # any others: a table of all of them
//
//   GAME   small, medium or large, then -plain or -flamework
//   KIND   full, noop, leaf, hub or hubType: README.md, "What is measured"
//   --compilers-from FILE   further compilers (`addCompilers` in lib/compilers.mjs): what the file names in `beside` takes part, and each of
//                the programs is compared with it
//   --reference ID   roblox-ts-dev for programs from before 0.1.0-alpha.10, which had the order of types of TypeScript 5.9.3
//   --rounds N   25 when not said: how often each program builds
//   --large-pages, --slot   as in run.mjs, which does the measuring: a build beside which others were at work is made again, all output is
//                compared with roblox-ts's, and a turn in which the machine changed its speed is taken once more
//   --save FILE  keeps the turn, with each build
//
// `new` and `main` have to be built the same way: a program of npm has profile data, a plain `blood build --release` has not. `main` builds
// twice in each round, under two names, which shows what the machine makes up.
// Exit 0: told, whichever way it came out. Exit 1: some output was not right. Exit 2: nothing was measured.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { BENCH } from "./lib/assemble.mjs";
import { addCompilers, byId } from "./lib/compilers.mjs";
import { of, pair, percent } from "./lib/pairs.mjs";

const fail = message => {
	console.error(message);
	process.exit(2);
};
const args = process.argv.slice(2);
const take = (name, fallback) => {
	const i = args.indexOf(`--${name}`);
	return i < 0 ? fallback : args.splice(i, 2)[1];
};
const [queue, save, rounds, from, reference] = [take("slot"), take("save"), Number(take("rounds", "25")), take("compilers-from"), take("reference", "roblox-ts-seven")];
const large = args.includes("--large-pages") ? args.splice(args.indexOf("--large-pages"), 1) : [];
const [game, kind, ...named] = args;
const [, size, ours] = /^(small|medium|large)-(plain|flamework)$/.exec(game ?? "") ?? fail("GAME is small, medium or large, then -plain or -flamework");
if (!["full", "noop", "leaf", "hub", "hubType"].includes(kind)) fail("KIND is full, noop, leaf, hub or hubType");
const programs = named.map(arg => {
	const [, id, rest] = /^([\w.-]+)=(.+)$/.exec(arg) ?? fail(`${arg}: NAME=PATH is meant`);
	const [file, ...more] = rest.split(",");
	if (!fs.existsSync(file)) fail(`${id}: no file ${file}`);
	return { id, label: id, file: path.resolve(file), args: more, reference };
});
if (programs.length === 0) fail("no program to measure: new=PATH main=PATH");
const main = programs.find(p => p.id === "main");
if (main) programs.push({ ...main, id: "main-again", label: "main-again" });

const flamework = ours === "flamework";
const beside = from && byId((await addCompilers(from)).beside?.[ours]);
if (from && !beside) fail(`${from} names nothing in beside.${ours}`);
const theirs = beside && { id: beside.id, variant: beside.variants.find(v => v.startsWith(ours)) };
const variant = flamework ? "flamework-v1" : "plain";
// A folder of its own, so that two calls at once do not share their projects. On the disk of the packages, which are linked into it.
const work = fs.mkdtempSync(path.join(BENCH, "work-against-"));
const fixed = path.join(BENCH, "tools/bloodmoon-3871d9f7");
const log = path.join(work, "log");
const child = spawnSync(process.execPath, [
	path.join(BENCH, "run.mjs"), "--sizes", size, "--variants", [...new Set([variant, theirs?.variant ?? variant])].join(","), "--compilers", [...programs.map(p => p.id), ...(theirs ? [theirs.id] : [])].join(","),
	...(from ? ["--compilers-from", from] : []),
	// All kinds are named, as what is kept of roblox-ts's output is that of the whole series; only one is timed.
	"--scenarios", "full,noop,leaf,hub,hubType", "--now", kind, "--untimed", [...new Set([reference, beside?.reference ?? reference])].join(","), "--runs", size === "large" ? "3" : "5",
	"--native-runs", String(rounds), "--no-install", ...(fs.existsSync(fixed) ? ["--steady", fixed] : []), ...(queue ? ["--slot", queue] : []), ...large, "--out", "against",
], { env: { ...process.env, BENCHMARK_WORK: work, BLOODMOON_ALSO: JSON.stringify(programs) }, encoding: "utf8", maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "pipe"] });
fs.writeFileSync(log, child.stdout + child.stderr);
const at = path.join(work, "series/against", `${size}.${kind}.json`);
const turn = fs.existsSync(at) ? JSON.parse(fs.readFileSync(at, "utf8")) : undefined;
if (!turn) {
	const kept = path.join(os.tmpdir(), `against-${process.pid}.log`);
	fs.copyFileSync(log, kept);
	const why = (child.stdout + child.stderr).split("\n").filter(l => /not kept:|Error|error/.test(l)).slice(-3).join("\n");
	fs.rmSync(work, { recursive: true, force: true });
	fail(`Not measured.\n${why}\nThe whole log: ${kept}`);
}
if (save) fs.copyFileSync(at, save);
fs.rmSync(work, { recursive: true, force: true });

const all = Object.fromEntries([...programs.map(p => [p.id, turn.timed[variant][p.id]]), ...(theirs ? [[theirs.id, turn.timed[theirs.variant][theirs.id]]] : [])]);
const wrong = Object.keys(all).filter(id => all[id].some(b => b.code !== 0 || !b.check || b.check.unexplained > 0 || b.check.missing > 0));
const ms = id => `${of(all[id], "wall").toFixed(3)} s`;
const mib = id => `${Math.round(of(all[id], "rss") / 2 ** 20)} MiB`;
const against = (a, b, words) => {
	const p = pair(all[a], all[b], "wall");
	return `${percent(p.mean)} (${percent(p.low)} to ${percent(p.high)}), ${p.high < 0 ? words[0] : p.low > 0 ? words[1] : "too close to tell"}`;
};
const [ahead, faster] = [["ahead", "behind"], ["faster", "slower"]];
const machine = `the fixed program ${turn.steady.map(s => `${s.wall.toFixed(2)} s${s.ghz ? ` at ${s.ghz.toFixed(2)} GHz` : ""}`).join(", then ")}`;
const right = wrong.length === 0 ? "all output right" : `OUTPUT NOT RIGHT: ${wrong.join(", ")}`;

if (all.new && main && programs.length === 3) {
	console.log(`new ${ms("new")}, main ${ms("main")}: ${against("new", "main", faster)}. Memory ${mib("new")}, main ${mib("main")}.`);
	if (theirs) console.log(`${theirs.id} ${ms(theirs.id)}, ${mib(theirs.id)}: new ${against("new", theirs.id, ahead)}; main ${against("main", theirs.id, ahead)}.`);
	// What the machine makes up, by a program against itself: seconds do not tell a difference smaller than that.
	const { low, high } = pair(all["main-again"], all.main, "wall");
	const told = Math.max(5, Math.ceil(100 * Math.max(-low, high)));
	console.log(`Control, ${game} ${kind}, ${rounds} rounds: main against itself ${against("main-again", "main", faster)}, so seconds do not tell a difference under about ${told} %: count instructions for that; ${machine}; ${right}.`);
} else {
	console.log(`${game} ${kind}, ${rounds} rounds, ${turn.started.slice(0, 16).replace("T", " ")} UTC; ${machine}; ${right}\n`);
	const ids = Object.keys(all);
	console.log(`| | time | processor time | memory |${theirs ? ` against ${theirs.id}, time |` : ""} against the one above, time |\n|---|---|---|---|---|${theirs ? "---|" : ""}`);
	ids.forEach((id, i) => console.log(`| ${id} | ${ms(id)} | ${of(all[id], "cpu").toFixed(3)} s | ${mib(id)} |${theirs ? ` ${id === theirs.id ? "" : against(id, theirs.id, ahead)} |` : ""} ${i === 0 || id === theirs?.id ? "" : against(id, ids[i - 1], faster)} |`));
}
process.exit(wrong.length === 0 ? 0 : 1);
