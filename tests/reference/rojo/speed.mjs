// node tests/reference/rojo/speed.mjs --bloodmoon PROGRAM [--sizes few,medium] [--ways stock,bloodmoon,live] [--edits 20]
// How long from saving a `.ts` to its change on the socket that Studio's plugin listens to, in milliseconds:
//   stock      rbxtsc -w, with rojo serve
//   bloodmoon  bloodmoon -w, with rojo serve
//   live       bloodmoon -w --serve
// All ways run side by side, each on a copy of its own, and take turns: one edit each, then the next. Each
// edit gives a constant a value it never had. `written` is when the compiler had written the Luau, `sent` how
// long after that the change came. Sizes: `few`, or one of the benchmark game's: small, medium, large.
// The packages are those of `benchmark/check.mjs`, which has to have run once. Close other programs first.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { decode } from "./msgpack.mjs";
import { Served, sleep } from "./served.mjs";
import { STACKS, assemble } from "../../../benchmark/lib/assemble.mjs";
import { applyEdit, importGraph, pickEdits } from "../../../benchmark/lib/graph.mjs";
import { outputOf } from "../../../benchmark/lib/watch.mjs";
import { generate } from "../../../benchmark/generator/generate.mjs";

const args = process.argv.slice(2);
const option = (name, otherwise) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : otherwise);
const bloodmoon = path.resolve(option("bloodmoon", "bloodmoon"));
const sizes = option("sizes", "few,medium").split(",");
const ways = option("ways", "stock,bloodmoon,live").split(",");
const edits = Number(option("edits", "20"));
const rojo = path.join(import.meta.dirname, "bin", process.platform === "win32" ? "rojo.exe" : "rojo");

/** The packages of the game, stock roblox-ts among them. */
function packages() {
	const cache = process.env.BLOODMOON_BENCH_CACHE ?? (process.platform === "win32" ? path.join(process.env.LOCALAPPDATA, "bloodmoon-benchmark") : path.join(process.env.XDG_CACHE_HOME ?? path.join(os.homedir(), ".cache"), "bloodmoon-benchmark"));
	const kept = path.join(cache, "stacks");
	const all = [path.join(STACKS, "ts5-dev"), ...(fs.existsSync(kept) ? fs.readdirSync(kept).filter(n => /^ts5-dev-[0-9a-f]+$/.test(n)).map(n => path.join(kept, n)) : [])];
	const found = all.map(dir => path.join(dir, "node_modules")).filter(dir => fs.existsSync(path.join(dir, "roblox-ts")));
	if (found.length === 0) throw new Error("no packages: run node benchmark/check.mjs once");
	return found.sort((x, y) => fs.statSync(y).mtimeMs - fs.statSync(x).mtimeMs)[0];
}
const modules = packages();

const FEW = {
	"shared/limits.ts": "export const LIMITS = { health: 100, speed: 16 };\nexport function clamp(n: number, most: number) {\n\treturn math.max(0, math.min(n, most));\n}\n",
	"shared/names.ts": 'export const NAMES = ["Ash", "Birch", "Cedar"];\n',
	"shared/score.ts": 'import { clamp, LIMITS } from "./limits";\nexport class Score {\n\tpoints = 0;\n\tadd(n: number) {\n\t\tthis.points = clamp(this.points + n, LIMITS.health);\n\t}\n}\n',
	"server/main.server.ts": 'import { NAMES } from "shared/names";\nimport { Score } from "shared/score";\nconst score = new Score();\nfor (const name of NAMES) {\n\tscore.add(name.size());\n}\nprint(score.points);\n',
	"client/main.client.ts": 'import { LIMITS } from "shared/limits";\nprint(LIMITS.speed);\n',
};

/** A project to compile and to serve, and the file in it to edit. */
function project(dir, size) {
	const generated = path.join(work, `generated-${size}`);
	if (size !== "few" && !fs.existsSync(generated)) generate({ size, seed: 1, out: generated });
	assemble({ dir, stack: "ts5-dev", variant: "plain", generated, modules });
	if (size !== "few") return pickEdits([importGraph(dir)]).leaf;
	fs.rmSync(path.join(dir, "src"), { recursive: true });
	for (const [name, text] of Object.entries(FEW)) {
		fs.mkdirSync(path.dirname(path.join(dir, "src", name)), { recursive: true });
		fs.writeFileSync(path.join(dir, "src", name), text);
	}
	const config = JSON.parse(fs.readFileSync(path.join(dir, "tsconfig.json"), "utf8"));
	config.compilerOptions.baseUrl = "src";
	fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify(config));
	return "server/main.server.ts";
}

/** Waits for the end of the first build of `program`, which has `said` something so far. */
async function built(way, said, program) {
	for (let i = 0; !/Found \d+ error/.test(said()); i++) {
		if (program.exitCode !== null || i > 6000) throw new Error(`${way} does not watch: ${said()}`);
		await sleep(50);
	}
	if (!/Found 0 errors/.test(said())) throw new Error(`${way} finds errors: ${said()}`);
}

/** A compiler that watches and a server, beside it or in it, in a project of their own. */
class Pair {
	static async start(way, size) {
		const p = new Pair();
		p.way = way;
		p.dir = path.join(work, `${size}-${way}`);
		p.file = project(p.dir, size);
		p.original = fs.readFileSync(path.join(p.dir, "src", p.file), "utf8");
		p.output = path.join(p.dir, outputOf(p.file).replaceAll(path.sep, "/"));
		running.push(p);
		if (way === "live") {
			p.served = await Served.start(bloodmoon, ["-w", "--serve", "--port", "PORT", "-p", p.dir], p.dir);
			await built(way, () => p.served.said, p.served.process);
		} else {
			const [of, ...words] = way === "stock" ? [process.execPath, path.join(modules, "roblox-ts/out/CLI/cli.js"), "build", "-w", "-p", p.dir] : [bloodmoon, "-w", "-p", p.dir];
			p.compiler = spawn(of, words, { cwd: p.dir, stdio: ["ignore", "pipe", "pipe"] });
			let said = "";
			for (const out of [p.compiler.stdout, p.compiler.stderr]) out.on("data", d => (said += d));
			await built(way, () => said, p.compiler);
			p.served = await Served.start(rojo, ["serve", p.dir, "--port", "PORT"]);
		}
		const { messageCursor } = decode((await p.served.ask("GET", `/api/read/${p.served.info.rootInstanceId}`)).body);
		await p.served.listen(messageCursor, bytes => p.take?.(bytes, performance.now()));
		return p;
	}

	/** Gives the constant the value `n`. Answers when it was saved, written and heard of. */
	async edit(n) {
		const stamp = () => fs.statSync(this.output, { throwIfNoEntry: false })?.mtimeMs;
		const before = stamp();
		const heard = new Promise(done => (this.take = (bytes, at) => bytes.includes(`benchmarkEdit = ${n}\n`) && done(at)));
		let end;
		heard.then(at => (end = at));
		const saved = performance.now();
		applyEdit(this.dir, this.file, n, this.original);
		let written;
		// Only its time is looked at: reading it would tell whoever watches the folder.
		while (end === undefined || written === undefined) {
			const now = performance.now();
			if (written === undefined && stamp() !== before) written = now;
			if (now - saved > 60000) throw new Error(`${this.way}: edit ${n} ${written === undefined ? "was not written" : "did not arrive"}`);
			// The shortest sleep on Windows takes 15 ms.
			await (process.platform === "win32" ? new Promise(setImmediate) : sleep(1));
		}
		return { written: written - saved, sent: end - written, whole: end - saved };
	}

	stop() {
		this.served?.stop();
		this.compiler?.kill("SIGKILL");
	}
}

const sorted = all => [...all].sort((x, y) => x - y);
const median = all => (sorted(all)[Math.floor((all.length - 1) / 2)] + sorted(all)[Math.ceil((all.length - 1) / 2)]) / 2;
/** The mean of the slowest tenth, or of the slowest alone. */
const slowest = all => {
	const some = sorted(all).slice(-Math.max(1, Math.round(all.length / 10)));
	return some.reduce((x, y) => x + y, 0) / some.length;
};

const work = fs.mkdtempSync(path.join(option("work", os.tmpdir()), "speed-"));
const running = [];
process.on("exit", () => {
	for (const p of running) p.stop();
	fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));

console.log("| Project | Way | Edits | Saved to written | Written to sent | Saved to sent |\n|---|---|---|---|---|---|");
for (const size of sizes) {
	const pairs = [];
	for (const way of ways) pairs.push(await Pair.start(way, size));
	await sleep(3000);
	const times = pairs.map(() => []);
	// The first of each is not counted: nothing is warm yet.
	for (let n = 0; n <= edits; n++) {
		for (let i = 0; i < pairs.length; i++) {
			// Neither at the same time after the last change each time, nor always in the same order.
			await sleep(700 + ((n * 137 + i * 61) % 300));
			const k = (i + n) % pairs.length;
			const took = await pairs[k].edit(1000 + n);
			if (n > 0) times[k].push(took);
		}
	}
	const files = importGraph(pairs[0].dir).files.length;
	pairs.forEach((p, i) => {
		const shown = part => `${median(times[i].map(t => t[part])).toFixed(0)} (${slowest(times[i].map(t => t[part])).toFixed(0)})`;
		console.log(`| ${size}, ${files} files | ${p.way} | ${edits} | ${shown("written")} | ${shown("sent")} | ${shown("whole")} |`);
		p.stop();
	});
}
console.log("\nMedian, and the mean of the slowest tenth, in ms.");
process.exit(0);
