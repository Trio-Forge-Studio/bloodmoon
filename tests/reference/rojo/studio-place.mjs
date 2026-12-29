// node tests/reference/rojo/studio-place.mjs FILE.rbxl --name NAME [--play run|1|2 | --run LUAU] [--blocks 1] [--save FILE] [--minutes 5]
// Opens a copy of the place in a Studio of its own, on Windows or macOS, waits until its Output has `=== NAME BEGIN ===` and, on a
// later line, `=== NAME END ===`, and saves what is between, with the first errors of the Output. `--play` starts Run mode, or a
// playtest with so many players, and `--run` does what the command bar does. `--blocks 2` waits for two such blocks in one window.
// Where a script cannot start that, it says to the person what to press. Studio is ended after it, and no other window is touched.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { sleep } from "./served.mjs";
import { Studio, findStudio, logFolder, removeSaves, roomForStudio } from "./studio-trial/studio.mjs";

const args = process.argv.slice(2);
const option = (name, otherwise) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : otherwise);
const [name, play, minutes] = [option("name"), option("play", "none"), Number(option("minutes", "5"))];
const [from, to] = [`=== ${name} BEGIN ===`, `=== ${name} END ===`];
if (!args[0] || !name || !/^(none|run|[1-8])$/.test(play) || !(minutes > 0)) {
	throw new Error("usage: node tests/reference/rojo/studio-place.mjs FILE.rbxl --name NAME [--play run|1|2 | --run LUAU] [--blocks 1] [--save FILE] [--minutes 5]");
}
const count = Number(option("blocks", "1"));
const save = path.resolve(option("save", `${path.basename(args[0], path.extname(args[0]))}.txt`));
const PRESS = {
	run: "Press F8, which runs the place without a player.",
	1: "Press F5, which plays the place.",
	2: `Beside the button that plays, choose "Server & Clients" with ${play} players, and start it.`,
};

const mark = `bloodmoon-place-${crypto.randomBytes(3).toString("hex")}`;
const work = fs.mkdtempSync(path.join(os.tmpdir(), `${mark}-`));
const at = name => path.join(work, name);
const studio = new Studio(findStudio());
process.on("exit", () => {
	studio.end();
	removeSaves(mark);
	fs.rmSync(work, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 });
});
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));

/** Studio's own logs of now: a playtest with several players has one for each. */
const logs = () => {
	const dir = logFolder();
	const names = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
	return names.filter(file => !old.has(file) && file.endsWith(".log")).map(file => path.join(dir, file));
};
const old = new Set(fs.existsSync(logFolder()) ? fs.readdirSync(logFolder()) : []);

/** The lines of a file as they were printed, without what Studio's own logs put before each. */
function linesOf(file) {
	if (!fs.existsSync(file)) return [];
	const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
	return lines.map(line => line.replace(/^\d{4}-\d\d-\d\dT[\d:.]+Z,[^[]*\[FLog::\w+\] ?/, "").trimEnd());
}

/** The lines between the marks, and whether as many blocks came as are waited for. */
function between(all) {
	const lines = [];
	let [isIn, ended] = [false, 0];
	for (const line of all) {
		if (ended === count) break;
		if (line.includes(from)) isIn = true;
		else if (isIn && line.includes(to)) [isIn, ended] = [false, ended + 1];
		else if (isIn && line !== "") lines.push(line);
	}
	return { lines, isWhole: ended === count };
}

/** The first errors that Studio's own logs have, which are red in the Output. */
const errors = () => logs().flatMap(file => fs.readFileSync(file, "utf8").split(/\r?\n/).filter(line => line.includes("[FLog::Error]")).slice(0, 10)).map(line => line.replace(/^.*?\[FLog::Error\] ?/, ""));

const place = at(`${mark}.rbxl`);
fs.copyFileSync(args[0], place);
fs.writeFileSync(at("start.luau"), fs.readFileSync(path.join(import.meta.dirname, "studio-trial", "place.luau"), "utf8").replace("@MODE@", play).replace("--@RUN@", () => option("run", "")));
const output = at("output.log");
// Several players have a Studio each.
await roomForStudio(play > 1 ? 8 : 4);
const began = Date.now();
studio.start("--task", "RunScript", "--localPlaceFile", place, "--runScriptFile", at("start.luau"), "--outputFile", output);
console.log(`Studio opens ${path.basename(args[0])}. It is waited for at most ${minutes} minutes.`);

let isTold = play === "none";
let seen;
let found;
while (Date.now() - began < minutes * 60000 && !studio.failed) {
	await sleep(250);
	const isOver = studio.isOver;
	const own = linesOf(output);
	const theirs = logs().map(linesOf);
	found = between(own);
	// A log cuts long lines, and the output file is late: so that one gets a moment more.
	if (found.isWhole) break;
	const other = theirs.map(between).find(b => b.isWhole);
	if (other) {
		seen ??= Date.now();
		if (Date.now() - seen > 8000 || isOver) {
			found = other;
			console.log("From a log of Studio, which cuts lines of more than about 1,000 letters.");
			break;
		}
	}
	const all = [own, ...theirs].flat();
	const why = all.find(line => line.startsWith("[place] cannot start"));
	const hasBegun = all.some(line => line.startsWith("[place] starts"));
	if (!isTold && (why || (!hasBegun && Date.now() - began > 90000))) {
		isTold = true;
		console.log(`\u0007\n>>> ${why ?? "Studio does not say that it starts anything."}\n>>> ${PRESS[play] ?? PRESS[2]}\n`);
	}
	if (isOver) break;
}
const red = errors();
if (found?.lines.length || red.length) fs.writeFileSync(save, `${[...(found?.lines ?? []), ...(red.length ? ["", "Errors:", ...red] : [])].join("\n")}\n`);
const seconds = Math.round((Date.now() - began) / 1000);
if (found?.isWhole) console.log(`${found.lines.length} lines are in ${save}, after ${seconds} seconds.`);
else console.error(`After ${seconds} seconds ${studio.failed ?? (studio.isOver ? "Studio has ended" : "the time is up")}, and ${found?.lines.length ? `only the beginning came, which is in ${save}` : `${from} did not come`}.`);
// Windows holds the folder as long as Studio runs.
await studio.stop();
process.exit(found?.isWhole ? 0 : 1);
