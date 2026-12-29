// node tests/reference/rojo/studio-trial.mjs PROGRAM [--only NAME,...] [--minutes 30] [--size large] [--out FILE]
// The trial of `PROGRAM -w --serve` in Roblox Studio itself, on Windows or macOS, through Bloodmoon's own plugin. It takes about half
// an hour, and somebody beside it, who does what `studio-trial.md` lists when this asks for it. It goes on after what fails, and
// writes all of it to one file, `studio-trial-result.md`.
// A second plugin (studio-trial/witness.luau) only reads the place: so each edit is seen where it has to arrive, and the time is
// that from saving. It opens places of its own in a Studio of its own, and puts back what it found: the plugins, and Studio's folders.
// `--only` takes the names of the parts, which go in this order, the most important first:
//   probes  what the plugin relies on in Studio
//   edits   the first time, all that a model can hold, and every kind of edit
//   hand    the editor, undo and a playtest: most of what the person does
//   breaks  the connection, the program and Studio go away and come back
//   large   a large project
//   rojo    the same through Rojo's own plugin, when that is installed
// After `--minutes` it stops wherever it is, cleans up and writes what it has.
// `--lune PROGRAM` puts Lune, with the plugin's stand-in for Studio, in Studio's place, to try this script itself. It has to be Lune
// itself: a tool manager's stand-in for it cannot be stopped.
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import readline from "node:readline/promises";
import { spawn, spawnSync } from "node:child_process";
import { freePort, sleep } from "./served.mjs";
import { Door, readPacket } from "./studio-trial/door.mjs";
import { Plugins, Studio, findStudio, hasRojo, pluginFolder, removeSaves, roomForStudio } from "./studio-trial/studio.mjs";
import { Witness, sumOf } from "./studio-trial/witness.mjs";
import { PLACE, project, put, small, things } from "./studio-trial/projects.mjs";
import { LuneStudio } from "./studio-trial/lune.mjs";
import { STACKS, assemble, linkTree } from "../../../benchmark/lib/assemble.mjs";
import { applyEdit, importGraph, pickEdits } from "../../../benchmark/lib/graph.mjs";
import { generate } from "../../../benchmark/generator/generate.mjs";

const here = import.meta.dirname;
const args = process.argv.slice(2);
const option = (name, otherwise) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : otherwise);
if (!args[0] || args[0].startsWith("--")) throw new Error("usage: node tests/reference/rojo/studio-trial.mjs PROGRAM [--only NAME,...] [--minutes 30] [--size large] [--out FILE]");
const program = path.resolve(args[0]);
const size = option("size", "large");
const PARTS = ["probes", "edits", "hand", "breaks", "large", "rojo"];
const only = option("only", PARTS.join(",")).split(",");
for (const name of only) if (!PARTS.includes(name)) throw new Error(`no part is called ${name}: they are ${PARTS.join(", ")}`);
const minutes = Number(option("minutes", "30"));
const result = path.resolve(option("out", "studio-trial-result.md"));
const lune = option("lune");

/** The port that the plugin asks first. */
const PORT = 34872;
const OURS = "Bloodmoon.rbxm";
const WITNESS = "BloodmoonTrial.lua";
const version = spawnSync(program, ["--version"], { encoding: "utf8" }).stdout?.trim();
/** How long a person may take. */
const PATIENCE = lune ? 20000 : 180000;

/** In the names of all that this makes, so that only that is removed. */
const mark = `bloodmoon-trial-${crypto.randomBytes(3).toString("hex")}`;
const work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `${mark}-`)));
const at = (...names) => path.join(work, ...names);

// The result.

const lines = [];
const notes = [];
const began = Date.now();
const count = { ok: 0, WRONG: 0, "not tried": 0 };
const cell = text => String(text).replace(/\s*\n\s*/g, " / ").replaceAll("|", "\\|").slice(0, 400);

function write() {
	const about = [`Program: ${version}`, `System: ${os.type()} ${os.release()} ${os.arch()}, ${os.cpus()[0]?.model}`, ...facts];
	const text = `# The trial in Studio\n\n${about.map(x => `- ${x}`).join("\n")}\n- ${count.ok} ok, ${count.WRONG} wrong, ${count["not tried"]} not tried, in ${Math.round((Date.now() - began) / 60000)} minutes\n\n| | What | Said |\n|---|---|---|\n${lines.join("\n")}\n${notes.length ? `\n## In full\n\n${notes.join("\n\n")}\n` : ""}`;
	// Whoever ran it is nobody's business.
	const hidden = [[work, "WORK"], [os.homedir(), "HOME"]].flatMap(([dir, name]) => [[dir, name], [dir.replaceAll("\\", "/"), name]]);
	fs.writeFileSync(result, hidden.reduce((all, [dir, name]) => all.replaceAll(dir, name), text));
}
const facts = [];

let isLate = false;
function record(how, name, said = "") {
	// What goes on after the end only fails because everything is taken away.
	if (isLate) return;
	count[how]++;
	lines.push(`| ${how} | ${cell(name)} | ${cell(said)} |`);
	console.log(`${how.padEnd(9)} ${name}${said ? `: ${said}` : ""}`);
	write();
}

/** Does one step and records how it went. Answers whether it went well. */
async function step(name, run) {
	if (!witness.isThere()) {
		record("not tried", name, "Studio does not answer any more");
		return false;
	}
	try {
		record("ok", name, (await run()) ?? "");
		return true;
	} catch (e) {
		record("WRONG", name, e.message);
		return false;
	}
}

const expect = (is, why) => {
	if (!is) throw new Error(why);
};
const isThere = what => what !== undefined && what !== null;

// The person.

const typed = readline.createInterface({ input: process.stdin });

/** Asks the person to do something, which `until` sees. In Lune the stand-in does `act`. */
async function person(text, until, act) {
	console.log(`\u0007\n>>> ${text}\n`);
	if (lune) await witness.ask("person", act);
	return await until();
}

/** Asks the person what they see. Empty or `y` is yes, anything else is what is wrong. */
async function look(text) {
	if (lune) return "nobody looked";
	console.log(`\u0007\n>>> ${text}\n    Enter for yes, or type what is wrong:`);
	const late = AbortSignal.timeout(PATIENCE);
	const said = await typed.question("", { signal: late }).catch(() => {
		throw new Error("nobody answered");
	});
	expect(/^(y|yes)?$/i.test(said.trim()), `the person says: ${said}`);
	return "seen";
}

// The program.

class Program {
	static all = new Set();
	said = "";

	constructor(words, cwd) {
		this.process = spawn(program, words, { cwd, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, NO_COLOR: "1" } });
		for (const out of [this.process.stdout, this.process.stderr]) out.on("data", d => (this.said += d));
		this.process.on("error", e => (this.said += e.message));
		this.process.on("exit", () => (this.isOver = true));
		Program.all.add(this);
	}

	async until(what, limit = 120000, from = 0) {
		for (const until = Date.now() + limit; !what.test(this.said.slice(from)); await sleep(5)) {
			expect(!this.isOver, `the program has ended: ${this.said.slice(-500)}`);
			expect(Date.now() < until, `the program does not say ${what}: ${this.said.slice(-500)}`);
		}
	}

	async stop() {
		Program.all.delete(this);
		if (this.isOver) return;
		this.process.kill("SIGKILL");
		for (let i = 0; i < 100 && !this.isOver; i++) await sleep(20);
	}
}

const run = (...words) => {
	const { status, stdout, stderr } = spawnSync(program, words, { encoding: "utf8" });
	expect(status === 0, `${words.join(" ")}: ${stdout}${stderr}`);
	return `${stdout}${stderr}`.trim();
};

/** The tree that the program at `port` has, by service, as `tree` of the witness gives it. */
async function treeOf(port) {
	const bytes = await new Promise((done, fail) =>
		http.get({ host: "127.0.0.1", port, path: "/bloodmoon/tree" }, r => {
			const got = [];
			r.on("data", d => got.push(d));
			r.on("end", () => (r.statusCode === 200 ? done(Buffer.concat(got)) : fail(new Error(`/bloodmoon/tree: ${r.statusCode}`))));
		}).on("error", fail),
	);
	const packet = readPacket(bytes);
	const all = new Map();
	const top = [];
	for (const { id, parent, name, class: c, keepsUnknown, source } of packet.nodes) {
		const n = { n: name, c, b: [], keepsUnknown, s: source && sumOf(packet.bytes.subarray(source[0], source[0] + source[1])) };
		all.set(id, n);
		(all.get(parent)?.b ?? top).push(n);
	}
	return top.length === 1 && top[0].c === "DataModel" ? top[0].b : top;
}

/** Adds to `out` what of `is`, in Studio, is not as in `should`. */
function compare(should, is, way, out) {
	if (should.c !== is.c) out.push(`${way} is a ${is.c}, not a ${should.c}`);
	// A script without code may come without a source.
	if (is.s !== undefined && is.s !== (should.s ?? sumOf(Buffer.alloc(0)))) out.push(`${way} has other code`);
	const left = [...(is.b ?? [])];
	for (const c of should.b) {
		const i = left.findIndex(x => x.n === c.n && x.c === c.c);
		if (i < 0) out.push(`${way}.${c.n} is missing`);
		else compare(c, left.splice(i, 1)[0], `${way}.${c.n}`, out);
	}
	if (!should.keepsUnknown) for (const c of left) out.push(`${way}.${c.n} is too much`);
}

const sizeOf = n => 1 + n.b.reduce((sum, c) => sum + sizeOf(c), 0);

/** Whether the place has what the program at `port` has. */
async function same(port) {
	const should = await treeOf(port);
	const is = await witness.ask("tree", { ways: should.map(s => [s.c]) }, 120000);
	const out = [];
	// The place has its own names for services.
	should.forEach((s, i) => compare(s, is[i], s.c, out));
	expect(out.length === 0, `${out.length} differences: ${out.slice(0, 5).join("; ")}`);
	return `${should.reduce((sum, s) => sum + sizeOf(s), 0)} instances`;
}

// Studio.

const witness = new Witness();
const plugins = new Plugins(lune ? at("plugins") : pluginFolder());
let studio;

async function startStudio(place) {
	await studio?.stop();
	expect(!isLate, "the time is up");
	studio = lune ? new LuneStudio(lune, witness, version.split(" ")[0]) : new Studio(findStudio());
	witness.heard = 0;
	if (!lune) await roomForStudio();
	studio.open(place);
	const limit = Date.now() + (lune ? 20000 : 300000);
	while (witness.heard === 0) {
		expect(!studio.failed && Date.now() < limit, studio.failed ?? "the trial's plugin does not answer: was it allowed to use the network?");
		await sleep(100);
	}
	return await witness.ask("hello", {}, 60000);
}

function putWitness(generation = 1) {
	const probes = fs.readFileSync(path.join(here, "studio-trial", "probes.luau"), "utf8");
	const text = fs.readFileSync(path.join(here, "studio-trial", "witness.luau"), "utf8");
	plugins.put(WITNESS, text.replace("--@PROBES@", () => probes).replaceAll("@PORT@", witness.port).replaceAll("@TOKEN@", witness.token).replaceAll("@GENERATION@", generation));
}

function makePlace(name) {
	const place = at(`${mark}-${name}.rbxl`);
	put(at("place"), { "default.project.json": PLACE });
	run("pack", at("place"), "-o", place);
	return place;
}

/** The packages of roblox-ts, only for the trial. */
let modules;
function installPackages() {
	if (modules) return;
	const from = option("modules");
	if (from) return void (modules = path.resolve(from));
	console.log("Installing packages with npm, once");
	for (const name of ["package.json", "package-lock.json", ".npmrc"]) if (fs.existsSync(path.join(STACKS, "ts5-dev", name))) put(work, { [`stack/${name}`]: fs.readFileSync(path.join(STACKS, "ts5-dev", name)) });
	const npm = spawnSync("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: at("stack"), stdio: "inherit", shell: process.platform === "win32" });
	expect(npm.status === 0, "npm ci failed");
	modules = at("stack", "node_modules");
}

// The parts.

const HELLO = ["ReplicatedStorage", "Shared", "hello"];
const THINGS = ["Workspace", "Things"];
const LONG = 60000;

/** Saves, and waits until it is in Studio. Answers how long that took, and each part of the way. */
async function edit(door, save, way, what, test, limit = 20000) {
	const [sent, said] = [door?.packets.length, door?.applied.length];
	// The question is there before the answer can be.
	const seen = witness.until(way, what, test, limit);
	await sleep(150);
	const saved = Date.now();
	save();
	const whole = (await seen) - saved;
	if (!door) return { whole };
	const packet = door.packets[sent];
	expect(packet, "it is in Studio, but no packet was seen");
	for (let i = 0; i < 100 && !(door.applied.at(-1)?.applied >= packet.number); i++) await sleep(20);
	const answer = door.applied.slice(said).find(a => a.applied >= packet.number);
	expect(answer, `the plugin does not say that change ${packet.number} is applied`);
	expect(!answer.failed?.length, `the plugin says that something failed: ${JSON.stringify(answer.failed)}`);
	return { whole, sent: packet.at - saved, there: answer.at - packet.at, ms: answer.ms, packets: door.packets.length - sent };
}
const told = t => `${t.whole} ms after saving${t.sent === undefined ? "" : `: sent after ${t.sent}, answered after another ${t.there}, of which the plugin says ${t.ms}`}`;
const median = all => [...all].sort((x, y) => x - y)[Math.floor(all.length / 2)];
const several = all => {
	const part = name => `${median(all.map(t => t[name]))} (${Math.min(...all.map(t => t[name]))} to ${Math.max(...all.map(t => t[name]))})`;
	return `median (least to most) of ${all.length}, ms from saving to seen in the place: ${part("whole")}${all[0].sent === undefined ? "" : `; saving to sent ${part("sent")}, sent to answered ${part("there")}`}`;
};

async function probes() {
	await step("probes", async () => {
		const all = await witness.ask("probe", {}, 60000);
		// JSON of an empty table is an object in Lune.
		if (!Array.isArray(all)) return "none";
		for (const { name, ok, said } of all) record(ok ? "ok" : "WRONG", `Studio: ${name}`, said);
		return `${all.length} asked`;
	});
}

async function firstTime(door) {
	const stray = ["ReplicatedStorage", "Shared", "Stray"];
	await step("nothing changes before a yes", async () => {
		await door.open();
		for (const until = Date.now() + 20000; !door.asked.some(q => q.url.startsWith("/bloodmoon")); await sleep(20)) expect(Date.now() < until, "the plugin does not ask for the program");
		const heard = Date.now();
		await sleep(lune ? 500 : 3000);
		const [is, hello] = await witness.ask("see", { all: [[stray, "ClassName"], [HELLO, "ClassName"]] });
		expect(is === "Folder" && hello === "nothing there", `it did: ${is}, ${hello}`);
		return `asked for the program ${heard - door.opened} ms after there was one`;
	});
	return await step("the first time", async () => {
		await person("In Studio, Bloodmoon asks about the project `bloodmoon-trial`. It should say that instances are added and that 1 is removed. Say yes.", () => witness.until(HELLO, "Source", { has: '"one"' }, PATIENCE), { do: "yes" });
		await witness.until(stray, "ClassName", { gone: true });
		await witness.until(["ReplicatedStorage", "Stays"], "ClassName", { is: "Folder" });
		return await same(door.to);
	});
}

const VALUES = [
	[["Workspace"], "Gravity", "50"],
	[["Lighting"], "ClockTime", "18"],
	[["Lighting"], "Ambient", "255, 128, 0"],
	[["Lighting"], "Brightness", "3"],
	[["SoundService"], "DistanceFactor", "5"],
	[["Players"], "CharacterAutoLoads", "false"],
	[["Workspace", "Block"], "Color", "255, 0, 0"],
	[["Workspace", "Block"], "Position", "0, 10, 0"],
	[["Workspace", "Block"], "Size", "8, 1, 8"],
	[["Workspace", "Block"], "Material", "Enum.Material.Neon"],
	[["Workspace", "Block"], "@Price", "12"],
	[["Workspace", "Block"], "@Label", "über"],
	[["Workspace", "Link"], "Value", "Workspace.Block"],
	[[...THINGS, "shapes", "Ball"], "Shape", "Enum.PartType.Ball"],
	[[...THINGS, "shapes", "Ball"], "Color", "0, 0, 255"],
	[[...THINGS, "shapes", "Ball"], "@Weight", "2.5"],
	[[...THINGS, "shapes", "Ball"], "#Round", "true"],
	[[...THINGS, "shapes", "Sword", "Mesh"], "MeshId", "rbxasset://fonts/sword.mesh"],
	[[...THINGS, "shapes", "MeshPart"], "MeshId", "rbxasset://fonts/sword.mesh"],
	[[...THINGS, "shapes", "MeshPart"], "Color", "255, 255, 0"],
	[[...THINGS, "shapes", "Light", "Fire"], "Rate", "7"],
	[["ReplicatedStorage", "Data", "words"], "ClassName", "LocalizationTable"],
	[["ReplicatedStorage", "Data", "note"], "Value", "one"],
];

async function values() {
	await step("properties, services, attributes, tags, references and models", async () => {
		const is = await witness.ask("see", { all: VALUES.map(([way, what]) => [way, what]) });
		// Lune does not know every property.
		const isUnknown = i => lune && is[i].includes("missing default value");
		const wrong = VALUES.flatMap(([way, what, should], i) => (is[i] === should || isUnknown(i) ? [] : [`${way.join(".")}.${what} is ${is[i]}, not ${should}`]));
		expect(wrong.length === 0, `${wrong.length} of ${VALUES.length}: ${wrong.join("; ")}`);
		return `all ${VALUES.length}${lune ? `, but for ${is.filter((_, i) => isUnknown(i)).length} that Lune cannot read` : ""}`;
	});
	await step("the picture", () => look("Look at the 3D view, zoomed out a little: a glowing red slab in the air, a blue ball, two red unions and a blue one, a large sword, a yellow sword and a part with red and yellow sparks. Is all of it there?"));
}

/** The edits of the table "What happens when", each a step. */
async function edits(home, door, p) {
	const save = files => () => put(home, files);
	const one = (name, files, way, what, test) => step(name, async () => told(await edit(door, save(files), way, what, test)));
	const hello = text => ({ "src/shared/hello.ts": `export const hello = "${text}";\n` });

	await step("a script, ten times", async () => {
		const all = [];
		for (let i = 0; i < 10; i++) {
			await sleep(700 + 37 * i);
			all.push(await edit(door, save(hello(`edit ${i}.`)), HELLO, "Source", { has: `"edit ${i}."` }));
		}
		return several(all);
	});
	await step("three scripts in one build are one change", async () => {
		const t = await edit(door, save({ ...hello("all"), "src/shared/other.ts": "export const other = 2;\n", "src/shared/deep/third.ts": "export const third = 2;\n" }), HELLO, "Source", { has: '"all"' });
		await witness.until(["ReplicatedStorage", "Shared", "other"], "Source", { has: "other = 2" });
		await witness.until(["ReplicatedStorage", "Shared", "deep", "third"], "Source", { has: "third = 2" });
		await sleep(500);
		return `${told(t)}; ${t.packets} packet(s)`;
	});
	await step("a build with errors sends nothing", async () => {
		const [sent, from] = [door.packets.length, p.said.length];
		put(home, { "src/shared/hello.ts": 'export const hello: number = "wrong";\n' });
		await p.until(/TS2322/, 20000, from);
		await sleep(1500);
		expect(door.packets.length === sent, "something was sent");
		await witness.until(HELLO, "Source", { has: '"all"' });
		return told(await edit(door, save(hello("right again")), HELLO, "Source", { has: '"right again"' }));
	});
	const shared = name => ["ReplicatedStorage", "Shared", name];
	await one("a new file", { "src/shared/new.ts": "export const fresh = 1;\n" }, shared("new"), "ClassName", { is: "ModuleScript" });
	await step("a file gets another name", async () => {
		const t = await edit(door, () => fs.renameSync(path.join(home, "src/shared/new.ts"), path.join(home, "src/shared/newer.ts")), shared("newer"), "ClassName", { is: "ModuleScript" });
		await witness.until(shared("new"), "ClassName", { gone: true });
		return `${told(t)}; ${door.packets.length} packets by now`;
	});
	await step("a file is deleted", async () => told(await edit(door, () => fs.rmSync(path.join(home, "src/shared/newer.ts")), shared("newer"), "ClassName", { gone: true })));
	const data = name => ["ReplicatedStorage", "Data", name];
	await one("plain Luau", { "data/plain.luau": "return 2\n" }, data("plain"), "Source", { has: "return 2" });
	await one("a .json", { "data/config.json": { speed: 2 } }, data("config"), "Source", { has: "speed = 2" });
	await one("a .toml", { "data/levels.toml": "first = 7\n" }, data("levels"), "Source", { has: "first = 7" });
	await one("a .txt", { "data/note.txt": "two" }, data("note"), "Value", { is: "two" });
	await step("a .csv", async () => {
		// What is in the table no script can read as one property. The answer of the plugin has to do.
		const sent = door.packets.length;
		put(home, { "data/words.csv": "Key,Source,en\nhi,Hi,Hello\n" });
		for (const until = Date.now() + 10000; !(door.applied.at(-1)?.applied >= door.packets[sent]?.number); await sleep(20)) expect(Date.now() < until, "no answer");
		expect(!door.applied.at(-1).failed?.length, JSON.stringify(door.applied.at(-1).failed));
		return "as the plugin says";
	});
	await one("a .meta.json", { "data/plain.meta.json": { attributes: { Fresh: true } } }, data("plain"), "@Fresh", { is: "true" });
	await one("a model in .model.json", { "models/shapes.model.json": things([0, 1, 0]) }, [...THINGS, "shapes", "Ball"], "Color", { is: "0, 255, 0" });
	const unions = path.join(home, "models/unions.rbxm");
	const kept = fs.readFileSync(unions);
	await step("a model in .rbxm goes", async () => told(await edit(door, () => fs.rmSync(unions), [...THINGS, "unions"], "ClassName", { gone: true })));
	await one("and comes back", { "models/unions.rbxm": kept }, [...THINGS, "unions"], "ClassName", { has: "" });

	const block = ["Workspace", "Block"];
	const tree = change => ({ "default.project.json": project(t => (change(t), t)) });
	await one("a property in the project file", tree(t => (t.Workspace.Block.$properties.Color = [0, 1, 1])), block, "Color", { is: "0, 255, 255" });
	await one("a property of a service", tree(t => (t.Lighting.$properties.ClockTime = 6)), ["Lighting"], "ClockTime", { is: "6" });
	await one("a property that goes back to its default", tree(t => delete t.Workspace.$properties.Gravity), ["Workspace"], "Gravity", { is: "196.2" });
	await step("another class: what is in it and what refers to it stays", async () => {
		const t = await edit(door, save(tree(t => (t.Workspace.Block.$className = "WedgePart"))), block, "ClassName", { is: "WedgePart" });
		await witness.until([...block, "Child"], "ClassName", { is: "Folder" });
		await witness.until(["Workspace", "Link"], "Value", { is: "Workspace.Block" });
		return told(t);
	});
	await step("a mistake in the project file changes nothing", async () => {
		const [sent, from] = [door.packets.length, p.said.length];
		put(home, { "default.project.json": '{ "name": "bloodmoon-trial", "tree": ' });
		await p.until(/error/, 20000, from);
		await sleep(1000);
		expect(door.packets.length === sent, "something was sent");
		put(home, { "default.project.json": project() });
		await witness.until(block, "ClassName", { is: "Part" }, LONG);
		return "";
	});
	await step("each change came through the socket", () => {
		const trees = door.asked.filter(q => q.url.startsWith("/bloodmoon/tree")).length;
		expect(trees === 1, `the whole tree was read ${trees} times`);
	});
	await step("after all that the place is as the program has it", () => same(door.to));
}

/** Does the part `name` if it is asked for, and notes how long it took. */
async function part(name, run) {
	if (!only.includes(name) || isLate) return;
	const from = Date.now();
	await run();
	facts.push(`${name}: ${Math.round((Date.now() - from) / 1000)} seconds`);
}

/** What needs the person: the editor, undo and a playtest. */
async function byHand(home, door) {
	const save = text => () => put(home, { "src/shared/hello.ts": `export const hello = "${text}";\n` });
	const editor = async test => {
		for (const until = Date.now() + PATIENCE; ; await sleep(100)) {
			const text = await witness.ask("editor", { way: HELLO });
			if (isThere(text) && test(text)) return text;
			expect(Date.now() < until, isThere(text) ? `the editor has ${JSON.stringify(text.slice(0, 200))}` : "no editor has the script open");
		}
	};
	await step("a script that is open in the editor", async () => {
		await witness.ask("open", { way: HELLO });
		await editor(() => true);
		const t = await edit(door, save("while open"), HELLO, "Source", { has: '"while open"' });
		await editor(text => text.includes('"while open"'));
		return told(t);
	});
	await step("a script that was changed in Studio: the file wins", async () => {
		await person("Studio has the script `hello` open. Type  -- mine  at its very end.", () => editor(text => text.includes("mine")), { do: "type", way: HELLO, text: "-- mine" });
		const t = await edit(door, save("the file wins"), HELLO, "Source", { has: '"the file wins"' });
		await editor(text => text.includes('"the file wins"') && !text.includes("mine"));
		return told(t);
	});
	await step("one change is one step for undo, and connecting again brings it back", async () => {
		const [one, two] = ["undone", "undone2"].map(name => ["ReplicatedStorage", "Shared", name]);
		await sleep(1000);
		await edit(door, () => put(home, { "src/shared/undone.ts": "export {};\n", "src/shared/undone2.ts": "export {};\n" }), one, "ClassName", { is: "ModuleScript" });
		await witness.until(two, "ClassName", { is: "ModuleScript" });
		await person("Click into the empty 3D view, then press Ctrl+Z (Cmd+Z on a Mac) once.", () => witness.until(one, "ClassName", { gone: true }, PATIENCE), { do: "undo" });
		await witness.until(two, "ClassName", { gone: true }, 3000);
		await person("Bloodmoon's window should say that undo took something back. Press Disconnect there, and then Connect.", () => witness.until(one, "ClassName", { is: "ModuleScript" }, PATIENCE), { do: "reconnect" });
		await witness.until(two, "ClassName", { is: "ModuleScript" }, 3000);
		return told(await edit(door, save("after undo"), HELLO, "Source", { has: '"after undo"' }));
	});
	await step("a playtest: the place in edit mode is changed", async () => {
		if (!lune) await look("Press F5 to play, wait until your character or the camera stands in the game, and come back here without stopping it. Does it play?");
		const { playing } = await witness.ask("hello");
		const t = await edit(door, save("while playing"), HELLO, "Source", { has: '"while playing"' });
		if (!lune) await look("Stop the playtest with Shift+F5. Is it over?");
		await witness.until(HELLO, "Source", { has: '"while playing"' });
		return `${playing} in the place while it plays; ${told(t)}; then ${told(await edit(door, save("after playing"), HELLO, "Source", { has: '"after playing"' }))}`;
	});
}

/** The last thing in a place: what undo brings back the program does not know, so the two are not the same any more. */
async function undoRemoval(home, door) {
	await step("undo brings back what was removed", async () => {
		const gone = ["ReplicatedStorage", "Shared", "gone"];
		await edit(door, () => put(home, { "src/shared/gone.ts": "export {};\n" }), gone, "ClassName", { is: "ModuleScript" });
		await sleep(1000);
		await edit(door, () => fs.rmSync(path.join(home, "src/shared/gone.ts")), gone, "ClassName", { gone: true });
		await person("Once more: click into the empty 3D view, then press Ctrl+Z (Cmd+Z on a Mac) once.", () => witness.until(gone, "ClassName", { is: "ModuleScript" }, PATIENCE), { do: "undo" });
	});
}

/** What breaks, and how it goes on. Answers the program that runs then. */
async function breaks(home, door, p, start) {
	const save = text => put(home, { "src/shared/hello.ts": `export const hello = "${text}";\n` });
	await step("the connection breaks while both run", async () => {
		await witness.ask("hold", { way: HELLO });
		await door.shut();
		for (const text of ["lost 1", "lost 2", "lost 3"]) {
			const from = p.said.length;
			save(text);
			await p.until(/Found 0 errors/, 20000, from);
		}
		await sleep(1000);
		const asked = door.asked.length;
		const opened = Date.now();
		await door.open();
		const there = await witness.until(HELLO, "Source", { has: '"lost 3"' }, LONG);
		const since = door.asked.slice(asked).map(q => q.url.replace(/session=[^&]*/, "session=ID"));
		expect(await witness.ask("isHeld", { way: HELLO }), "the script is another instance now");
		expect(!since.some(url => url.startsWith("/bloodmoon/tree")), `it reads the whole tree again: ${since.join(", ")}`);
		return `there ${there - opened} ms after the way was free again, by ${since.at(-1)}`;
	});
	await step("the program is killed, and starts again", async () => {
		await witness.ask("hold", { way: HELLO });
		await p.stop();
		save("started again");
		await sleep(1000);
		const from = Date.now();
		p = await start();
		const there = await witness.until(HELLO, "Source", { has: '"started again"' }, LONG);
		expect(await witness.ask("isHeld", { way: HELLO }), "the script is another instance now");
		return `there ${there - from} ms after the start of the program, without a question; ${await same(door.to)}`;
	});
	await step("a new connection to a place that is up to date changes nothing", async () => {
		const held = [...THINGS, "shapes", "Ball"];
		await witness.ask("hold", { way: held });
		await p.stop();
		p = await start();
		const asked = door.asked.length;
		for (const until = Date.now() + LONG; !door.asked.slice(asked).some(q => q.url.startsWith("/bloodmoon/changes")); await sleep(50)) expect(Date.now() < until, "it does not connect again");
		await sleep(1000);
		expect(await witness.ask("isHeld", { way: held }), "the ball is another instance now");
		return await same(door.to);
	});
	return p;
}

/** The three unions of rbx-dom's tests, in one model: Rojo takes no file with several instances at its top. */
function unionsModel() {
	const file = path.join(here, "rbx-dom", "test-files", "models", "unions", "xml.rbxmx");
	if (!fs.existsSync(file)) spawnSync(process.execPath, [path.join(here, "setup.mjs")], { stdio: "inherit" });
	const text = fs.readFileSync(file, "utf8");
	const [from, to] = [text.indexOf("<Item "), text.lastIndexOf("</Item>") + "</Item>".length];
	const top = `<Item class="Model" referent="TOP"><Properties><string name="Name">unions</string></Properties>${text.slice(from, to)}</Item>`;
	put(at("unions"), { "default.project.json": '{ "name": "unions", "tree": { "$path": "unions.rbxmx" } }', "unions.rbxmx": text.slice(0, from) + top + text.slice(to) });
	run("pack", at("unions"), "-o", at("unions.rbxm"));
	return fs.readFileSync(at("unions.rbxm"));
}

function makeSmall() {
	const home = at("small");
	if (!fs.existsSync(home)) {
		installPackages();
		put(home, small(unionsModel()));
		linkTree(modules, path.join(home, "node_modules"));
	}
	return home;
}

async function smallProject() {
	const home = makeSmall();
	const door = new Door(PORT, await freePort());
	const start = async () => {
		const p = new Program(["-w", "--serve", "--port", String(door.to), "-p", home], home);
		await p.until(/Found \d+ error/);
		expect(/Found 0 errors/.test(p.said), p.said);
		return p;
	};
	let p = await start();
	const place = makePlace("small");
	try {
		const { version, isEdit } = await startStudio(place);
		facts.push(`Studio: ${version}`);
		expect(isEdit, "the place is not open for editing");
		await part("probes", probes);
		if (!["edits", "hand", "breaks"].some(name => only.includes(name))) return;
		door.opened = Date.now();
		if (await firstTime(door)) {
			await part("edits", async () => {
				await values();
				await edits(home, door, p);
			});
			await part("hand", () => byHand(home, door));
			await part("breaks", async () => (p = await breaks(home, door, p, start)));
			await part("hand", () => undoRemoval(home, door));
			if (!lune && only.includes("breaks")) {
				await step("what Studio does when the file of a plugin changes", async () => {
					const from = witness.notes.length;
					putWitness(2);
					await sleep(10000);
					return witness.notes.slice(from).join("; ") || "nothing for 10 seconds";
				});
				putWitness();
			}
			facts.push(`What the trial's plugin said by itself: ${witness.notes.join("; ")}`);
		}
		if (!only.includes("breaks")) return;
		const opened = await startStudio(place).then(() => true, e => (record("WRONG", "Studio is closed and opened again", e.message), false));
		if (opened) {
			await step("Studio is closed and opened again", async () => {
				await person("Studio is open again, with the same empty place. Bloodmoon asks once more: say yes.", () => witness.until(["Workspace", "Block"], "ClassName", { is: "Part" }, PATIENCE), { do: "yes" });
				await sleep(1000);
				return await same(door.to);
			});
		}
	} finally {
		if (door.wrong.length) notes.push(`What was not understood:\n\n${door.wrong.join("\n")}`);
		const failed = door.applied.flatMap(a => a.failed ?? []);
		if (failed.length) notes.push(`What the plugin said failed:\n\n${failed.map(f => `- ${JSON.stringify(f)}`).join("\n")}`);
		notes.push(`What the program said, the small project:\n\n\`\`\`\n${p.said.slice(-6000)}\n\`\`\``);
		if (studio?.said) notes.push(`What the plugin showed last, in Lune:\n\n\`\`\`\n${studio.said.slice(-3000)}\n\`\`\``);
		await p.stop();
		await door.shut();
	}
}

/** The large project goes the way a user has it: on the port that the program takes by itself, with nothing in between. */
async function largeProject() {
	const home = at("large");
	installPackages();
	generate({ size, seed: 1, out: at("generated") });
	assemble({ dir: home, stack: "ts5-dev", variant: "plain", generated: at("generated"), modules });
	const place = makePlace("large");
	const p = new Program(["-w", "--serve", "-p", home], home);
	try {
		await p.until(/Found 0 errors/, 300000);
		await startStudio(place);
		const { leaf } = pickEdits([importGraph(home)]);
		const [side, ...rest] = leaf.replace(/\.tsx?$/, "").split("/");
		const way = [...{ server: ["ServerScriptService"], shared: ["ReplicatedStorage"], client: ["StarterPlayer", "StarterPlayerScripts"] }[side], "TS", ...rest];
		const isIn = await step(`a large project, ${importGraph(home).files.length} files`, async () => {
			const there = () => witness.until(way, "ClassName", { is: "ModuleScript" }, 2 * PATIENCE);
			await person("The large project: Bloodmoon asks about `lanternfall`. Say yes.", there, { do: "yes" });
			for (const until = Date.now() + 2 * PATIENCE; ; await sleep(1000)) {
				try {
					return await same(PORT);
				} catch (e) {
					if (Date.now() > until) throw e;
				}
			}
		});
		if (!isIn) return;
		await step("a script in the large project, ten times", async () => {
			const original = fs.readFileSync(path.join(home, "src", leaf), "utf8");
			const all = [];
			for (let i = 1; i <= 10; i++) {
				await sleep(1000);
				all.push(await edit(undefined, () => applyEdit(home, leaf, 1000 + i, original), way, "Source", { has: `benchmarkEdit = ${1000 + i}` }, LONG));
			}
			return several(all);
		});
		await step("it goes on where it was", () => same(PORT));
	} finally {
		notes.push(`What the program said, the large project:\n\n\`\`\`\n${p.said.slice(-3000)}\n\`\`\``);
		await p.stop();
	}
}

/** The same through Rojo's own plugin, which Bloodmoon also serves. */
async function throughRojo() {
	const names = ["a connection", "a changed script", "a new file, its new name and its end", "a property", "a model", "the program starts again", "five edits, an error and a file that goes with bloodmoon -w --serve"];
	if (lune || !hasRojo()) return names.forEach(name => record("not tried", `Rojo's plugin: ${name}`, "the plugin of Rojo is not installed"));
	const home = at("rojo");
	const plain = {
		"default.project.json": { name: "try", tree: { $className: "DataModel", ReplicatedStorage: { Shared: { $path: "shared" } }, ServerScriptService: { Server: { $path: "server" } }, Workspace: { Block: { $className: "Part", $properties: { Anchored: true, Size: [8, 1, 8], Position: [0, 10, 0], Color: [1, 0, 0] } } } } },
		"shared/Hello.luau": 'return "one"\n',
		"server/Main.server.luau": "print(require(game.ReplicatedStorage.Shared.Hello))\n",
	};
	put(home, plain);
	const [shared, block] = [name => ["ReplicatedStorage", "Shared", name], ["Workspace", "Block"]];
	plugins.remove(OURS);
	let p = new Program(["serve", home], home);
	const until = (...what) => witness.until(...what, LONG);
	const connect = "in Rojo's plugin choose Connect (localhost, 34872) and accept what it asks";
	try {
		await p.until(/Serving/);
		await startStudio(makePlace("rojo"));
		await step(`Rojo's plugin: ${names[0]}`, async () => {
			await person(`Now Rojo's own plugin: with its two-way sync off, ${connect}.`, () => witness.until(shared("Hello"), "Source", { has: "one" }, PATIENCE));
			await until(["ServerScriptService", "Server", "Main"], "ClassName", { is: "Script" });
			const [position, color] = await witness.ask("see", { all: [[block, "Position"], [block, "Color"]] });
			expect(position === "0, 10, 0" && color === "255, 0, 0", `the block is at ${position} with the color ${color}`);
		});
		await step(`Rojo's plugin: ${names[1]}`, async () => told(await edit(undefined, () => put(home, { "shared/Hello.luau": 'return "two"\n' }), shared("Hello"), "Source", { has: "two" })));
		await step(`Rojo's plugin: ${names[2]}`, async () => {
			put(home, { "shared/New.luau": "return 1\n" });
			await until(shared("New"), "ClassName", { is: "ModuleScript" });
			fs.renameSync(path.join(home, "shared/New.luau"), path.join(home, "shared/Other.luau"));
			await until(shared("Other"), "ClassName", { is: "ModuleScript" });
			await until(shared("New"), "ClassName", { gone: true });
			fs.rmSync(path.join(home, "shared/Other.luau"));
			await until(shared("Other"), "ClassName", { gone: true });
		});
		await step(`Rojo's plugin: ${names[3]}`, async () => {
			const changed = structuredClone(plain["default.project.json"]);
			changed.tree.Workspace.Block.$properties.Color = [0, 1, 0];
			return told(await edit(undefined, () => put(home, { "default.project.json": changed }), block, "Color", { is: "0, 255, 0" }));
		});
		await step(`Rojo's plugin: ${names[4]}`, async () => {
			put(home, { "shared/Thing.model.json": things() });
			await until(shared("Thing").concat("Ball"), "Color", { is: "0, 0, 255" });
			await until(shared("Thing").concat("MeshPart"), "MeshId", { has: "sword.mesh" });
		});
		await step(`Rojo's plugin: ${names[5]}`, async () => {
			await witness.ask("hold", { way: shared("Hello") });
			await p.stop();
			p = new Program(["serve", home], home);
			await p.until(/Serving/);
			put(home, { "shared/Hello.luau": 'return "three"\n' });
			await person(`The program was started again. Rojo's plugin says that the connection is lost: ${connect}.`, () => witness.until(shared("Hello"), "Source", { has: "three" }, PATIENCE));
			expect(await witness.ask("isHeld", { way: shared("Hello") }), "the script is another instance now");
		});
		await step(`Rojo's plugin: ${names[6]}`, async () => {
			await p.stop();
			const own = makeSmall();
			put(own, { "src/shared/hello.ts": 'export const hello = "rojo";\n', "src/shared/gone.ts": "export {};\n" });
			p = new Program(["-w", "--serve", "-p", own], own);
			await p.until(/Found 0 errors/);
			const hello = ["ReplicatedStorage", "Shared", "hello"];
			await person(`Another project is served now: ${connect}.`, () => witness.until(hello, "Source", { has: '"rojo"' }, PATIENCE));
			const all = [];
			for (let i = 0; i < 5; i++) {
				all.push(await edit(undefined, () => put(own, { "src/shared/hello.ts": `export const hello = "r${i}.";\n` }), hello, "Source", { has: `"r${i}."` }));
				await sleep(700);
			}
			const from = p.said.length;
			put(own, { "src/shared/hello.ts": 'export const hello: number = "wrong";\n' });
			await p.until(/TS2322/, 20000, from);
			await sleep(1500);
			await until(hello, "Source", { has: '"r4."' });
			put(own, { "src/shared/hello.ts": 'export const hello = "right";\n' });
			await until(hello, "Source", { has: '"right"' });
			fs.rmSync(path.join(own, "src/shared/gone.ts"));
			await until(["ReplicatedStorage", "Shared", "gone"], "ClassName", { gone: true });
			return several(all);
		});
	} finally {
		notes.push(`What the program said, through Rojo's plugin:\n\n\`\`\`\n${p.said.slice(-2000)}\n\`\`\``);
		await p.stop();
	}
}

/** Puts back what was there. It also runs when somebody stops the script. */
let isClean = false;
function clean() {
	if (isClean) return;
	isClean = true;
	for (const p of Program.all) p.process.kill("SIGKILL");
	studio?.end();
	plugins.restore();
	if (!lune) removeSaves(mark);
	fs.rmSync(work, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 });
}
process.on("exit", clean);
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));

if (!lune) findStudio();
const taken = await fetch(`http://127.0.0.1:${PORT}/`).then(() => true, () => false);
if (taken) throw new Error(`something serves on port ${PORT} already, Rojo or Bloodmoon: stop it first`);
await witness.start();
putWitness();
plugins.keep(OURS);
// What has our name goes away for the trial, whatever it is, and comes back after it.
plugins.remove(OURS);
if (lune) run("studio", "-o", path.join(plugins.dir, OURS));
else record("ok", "bloodmoon studio", run("studio"));
const late = new Promise(done => setTimeout(done, minutes * 60000, "late"));
for (const [names, run] of [
	[["probes", "edits", "hand", "breaks"], smallProject],
	[["large"], () => part("large", largeProject)],
	[["rojo"], () => part("rojo", throughRojo)],
]) {
	const asked = names.filter(name => only.includes(name));
	if (asked.length === 0 || isLate) continue;
	try {
		if ((await Promise.race([run(), late])) !== "late") continue;
		record("not tried", "the rest", `the ${minutes} minutes were over`);
		isLate = true;
	} catch (e) {
		record("WRONG", asked.join(", "), e.stack);
	}
}
await studio?.stop();
isLate = false;
if (!lune) {
	try {
		const said = [run("studio"), run("studio", "--remove")];
		expect(!fs.existsSync(path.join(plugins.dir, OURS)), said.join("; "));
		record("ok", "bloodmoon studio --remove", said[1]);
	} catch (e) {
		record("WRONG", "bloodmoon studio --remove", e.message);
	}
}
witness.stop();
typed.close();
clean();
write();
console.log(`\n${count.ok} ok, ${count.WRONG} wrong, ${count["not tried"]} not tried. All of it is in ${result}`);
process.exit(count.WRONG > 0 ? 1 : 0);
