// Roblox Studio on this machine: where it is, its folder of plugins, and a start of our own. No other window of it is touched.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { sleep } from "../served.mjs";

const isWindows = process.platform === "win32";

export function findStudio() {
	if (process.env.BLOODMOON_STUDIO) return process.env.BLOODMOON_STUDIO;
	if (isWindows) {
		// The installer changes this with each version of Studio.
		const said = spawnSync("reg", ["query", "HKCR\\roblox-studio\\shell\\open\\command", "/ve"], { encoding: "utf8" }).stdout ?? "";
		const at = /"([^"]+)"/.exec(said)?.[1];
		if (at && fs.existsSync(at)) return at;
		// `reg` does not write all letters as they are, and the name of a person can be in the path.
		const rest = at && /[\\/]Roblox[\\/]Versions[\\/].*/.exec(at)?.[0];
		if (rest && fs.existsSync(process.env.LOCALAPPDATA + rest)) return process.env.LOCALAPPDATA + rest;
	} else if (process.platform === "darwin") {
		for (const apps of ["/Applications", path.join(os.homedir(), "Applications")]) {
			const at = path.join(apps, "RobloxStudio.app/Contents/MacOS/RobloxStudio");
			if (fs.existsSync(at)) return at;
		}
	}
	throw new Error("Roblox Studio is not found. BLOODMOON_STUDIO can name its program");
}

export const pluginFolder = () => (isWindows ? path.join(process.env.LOCALAPPDATA, "Roblox", "Plugins") : path.join(os.homedir(), "Documents", "Roblox", "Plugins"));

/** Where Studio writes a log of each start. */
export const logFolder = () => (isWindows ? path.join(process.env.LOCALAPPDATA, "Roblox", "logs") : path.join(os.homedir(), "Library", "Logs", "Roblox"));

/** Where Studio keeps what it saves by itself. */
const saves = () => (isWindows ? [path.join(process.env.LOCALAPPDATA, "Roblox", "RobloxStudio", "AutoSaves"), path.join(os.homedir(), "Documents", "ROBLOX", "AutoSaves")] : [path.join(os.homedir(), "Documents", "ROBLOX", "AutoSaves"), path.join(os.homedir(), "Documents", "Roblox", "AutoSaves")]);

/** Removes what Studio saved by itself of the places whose names have `mark` in them. */
export function removeSaves(mark) {
	for (const dir of saves()) {
		if (!fs.existsSync(dir)) continue;
		for (const name of fs.readdirSync(dir)) if (name.includes(mark)) fs.rmSync(path.join(dir, name), { recursive: true, force: true });
	}
}

/** Whether Rojo's plugin is there: as a file, or from Roblox's store. */
export function hasRojo() {
	if (fs.existsSync(pluginFolder()) && fs.readdirSync(pluginFolder()).some(name => /rojo/i.test(name))) return true;
	const store = isWindows ? path.join(process.env.LOCALAPPDATA, "Roblox") : path.join(os.homedir(), "Documents", "Roblox");
	if (!fs.existsSync(store)) return false;
	// By the number of its page.
	return fs.readdirSync(store).some(id => /^\d+$/.test(id) && fs.existsSync(path.join(store, id, "InstalledPlugins", "13916111004")));
}

/** How many Studios are open, whoever opened them. */
function open() {
	const said = isWindows ? spawnSync("tasklist", ["/FI", "IMAGENAME eq RobloxStudioBeta.exe", "/FO", "CSV", "/NH"], { encoding: "utf8" }).stdout : spawnSync("ps", ["-axo", "comm="], { encoding: "utf8" }).stdout;
	return (said ?? "").split("\n").filter(line => (isWindows ? line.startsWith('"RobloxStudioBeta.exe"') : line.trim().endsWith("/MacOS/RobloxStudio"))).length;
}

/** Waits until no other Studio is open and so many GB of memory are free. macOS does not say how much it could free. */
export async function roomForStudio(gigabytes = 4) {
	let why;
	for (const until = Date.now() + 120000; ; await sleep(2000)) {
		const free = os.freemem() / 2 ** 30;
		if (open() > 0) why = "another Roblox Studio is open, and there should be one at a time";
		else if (isWindows && free < gigabytes) why = `only ${free.toFixed(1)} GB of memory are free, and Studio should have ${gigabytes}`;
		else return;
		if (Date.now() > until) throw new Error(why);
	}
}

/** The programs that `id` has started, and those that they have. */
function below(id) {
	const all = spawnSync("ps", ["-axo", "pid=,ppid="], { encoding: "utf8" }).stdout.trim().split("\n").map(line => line.trim().split(/\s+/).map(Number));
	const of = parent => all.filter(([, p]) => p === parent).flatMap(([child]) => [child, ...of(child)]);
	return of(id);
}

export class Studio {
	constructor(program) {
		this.program = program;
	}

	start(...words) {
		this.process = spawn(this.program, words, { stdio: "ignore" });
		this.process.on("error", e => (this.failed = e.message));
		this.process.on("exit", () => (this.isOver = true));
	}

	open(place) {
		this.start("--task", "EditFile", "--localPlaceFile", place);
	}

	/** Ends it at once, with the programs that it has started, as for the players of a playtest. */
	end() {
		if (!this.process?.pid || this.isOver) return;
		if (isWindows) spawnSync("taskkill", ["/PID", String(this.process.pid), "/T", "/F"]);
		else spawnSync("kill", ["-9", ...below(this.process.pid).map(String)]);
		this.process.kill("SIGKILL");
	}

	async stop() {
		if (!this.process || this.isOver) return;
		this.end();
		for (let i = 0; i < 100 && !this.isOver; i++) await sleep(100);
		// Windows holds its files for a moment longer.
		await sleep(1000);
	}
}

/** Writes a file that is whole when it gets its name. */
function putWhole(to, bytes) {
	fs.writeFileSync(`${to}.part`, bytes);
	fs.renameSync(`${to}.part`, to);
}

/** The files of ours in Studio's folder of plugins, and what was there before. */
export class Plugins {
	constructor(dir) {
		this.dir = dir;
		this.wasThere = fs.existsSync(dir);
		this.before = new Map();
	}

	/** Remembers what has this name now, before anything of ours gets it. */
	keep(name) {
		const at = path.join(this.dir, name);
		if (!this.before.has(name)) this.before.set(name, fs.existsSync(at) ? fs.readFileSync(at) : undefined);
		return at;
	}

	put(name, bytes) {
		const at = this.keep(name);
		fs.mkdirSync(this.dir, { recursive: true });
		putWhole(at, bytes);
	}

	remove(name) {
		fs.rmSync(this.keep(name), { force: true });
	}

	restore() {
		for (const [name, bytes] of this.before) {
			const at = path.join(this.dir, name);
			if (bytes === undefined) fs.rmSync(at, { force: true });
			else putWhole(at, bytes);
		}
		if (!this.wasThere && fs.existsSync(this.dir) && fs.readdirSync(this.dir).length === 0) fs.rmdirSync(this.dir);
	}
}
