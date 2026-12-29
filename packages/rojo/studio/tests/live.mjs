// node packages/rojo/studio/tests/live.mjs PROGRAM [NAME...] [--luau]
// Our plugin, in Lune, connected to the real `PROGRAM serve` and `PROGRAM -w --serve`. After every case the place it keeps
// has to be what `PROGRAM pack` makes of the same folder; `same_place.luau` says what the two may differ in. The cases are the
// rows of "What happens when" in docs/studio.md, and bad moments. With NAMEs only those cases. `--luau` leaves out those that
// compile, which need `node tests/reference/roblox-ts/setup.mjs`: for a PROGRAM that has no compiler, `packages/rojo/src/place/tool.blood`.
// Nothing here fails because the machine is slow: what has to come is waited for as long as `LONG`, and a fixed wait is only
// there to see something that must not come.
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import { freePort, sleep } from "../../../../tests/reference/rojo/served.mjs";
import { lune } from "../lune.mjs";

const words = process.argv.slice(2);
const isLuauOnly = words.includes("--luau");
const [given, ...names] = words.filter(w => w !== "--luau");
if (!given) throw new Error("usage: node packages/rojo/studio/tests/live.mjs PROGRAM [NAME...] [--luau]");
const program = path.resolve(given);
const oracle = path.join(import.meta.dirname, "../../../../tests/reference/roblox-ts");
const LONG = 60000;
const QUIET = 500;
const PORT = 34872;

const PROJECT = {
	name: "game",
	tree: {
		$className: "DataModel",
		ReplicatedStorage: { Shared: { $path: "shared" }, Kept: { $path: "kept", $ignoreUnknownInstances: true } },
		ServerScriptService: { Server: { $path: "server" } },
		StarterPlayer: { StarterPlayerScripts: { Client: { $path: "client" } } },
		Lighting: { $properties: { Ambient: [0.5, 0.25, 0], Brightness: 1.1, GlobalShadows: false }, $attributes: { Mood: "dark" } },
		Workspace: {
			$properties: { Gravity: 100.3 },
			Floor: { $className: "Part", $properties: { Anchored: true, Size: [20, 1, 20], Color: [1, 0, 0], Material: "Neon", Position: [0, 5, 0], Orientation: [30, 60, 45] } },
			Terrain: { $attributes: { Seed: 5 } },
		},
	},
};
const FILES = {
	"default.project.json": JSON.stringify(PROJECT),
	"shared/a.luau": "return 1\n",
	"shared/b.luau": "return 2\n",
	"shared/deep/c.luau": "return 3\n",
	"shared/deep/inner/d.luau": "return 4\n",
	"shared/init.meta.json": '{ "attributes": { "Version": 1 } }',
	"kept/k.luau": "return 5\n",
	"server/main.server.luau": 'print("é \\0 ünï")\n',
	"client/main.client.luau": "print(1)\n",
	"server/car.model.json": JSON.stringify({
		ClassName: "Model",
		attributes: { Rojo_Id: "car", Rojo_Target_PrimaryPart: "body" },
		Children: [
			{ Name: "Body", ClassName: "Part", Properties: { Transparency: 0.5 }, attributes: { Rojo_Id: "body" } },
			{ Name: "Wheel", ClassName: "Part", Properties: { Shape: "Ball" } },
			{ Name: "Wheel", ClassName: "Part", Properties: { Shape: "Cylinder" } },
		],
	}),
};

const expect = (is, why) => {
	if (!is) throw new Error(why);
};

/** Luau has one empty table, and it comes as `{}`. */
const listOf = value => (Array.isArray(value) ? value : []);

function put(home, files) {
	for (const [name, text] of Object.entries(files)) {
		const to = path.join(home, name);
		fs.mkdirSync(path.dirname(to), { recursive: true });
		fs.writeFileSync(to, text);
	}
}

/** A folder with a project, and the program that serves it, or does not at the moment. */
class Program {
	said = "";
	/** @param isCompiled whether it is TypeScript, for `-w --serve` */
	constructor(files, isCompiled = false) {
		this.home = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-studio-"));
		this.isCompiled = isCompiled;
		put(this.home, files);
		if (isCompiled) {
			const config = JSON.parse(fs.readFileSync(path.join(oracle, "tsconfig.json"), "utf8"));
			const own = { ...config.compilerOptions, rootDir: "src", outDir: "out" };
			for (const name of ["incremental", "tsBuildInfoFile", "paths", "baseUrl"]) delete own[name];
			put(this.home, { "package.json": '{ "name": "game" }', "tsconfig.json": JSON.stringify({ compilerOptions: own, include: ["src"] }) });
			fs.symlinkSync(path.join(oracle, "node_modules"), path.join(this.home, "node_modules"), "junction");
		}
	}

	/** Starts it at a free port, and waits until it answers. */
	async start() {
		for (let i = 0; ; i++) {
			this.port = await freePort();
			this.isOver = false;
			const from = this.said.length;
			const args = this.isCompiled ? ["-w", "--serve", "-p", this.home] : ["serve", this.home];
			const own = (this.process = spawn(program, [...args, "--port", String(this.port)], { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, NO_COLOR: "1" } }));
			for (const out of [own.stdout, own.stderr]) out.on("data", d => (this.said += d));
			own.on("exit", () => own === this.process && (this.isOver = true));
			own.on("error", e => {
				this.said += e.message;
				if (own === this.process) this.isOver = true;
				own.isMissing = true;
			});
			for (const until = performance.now() + LONG; !this.isOver && performance.now() < until; await sleep(25)) {
				try {
					// The last test of the machine's own: another program may have taken the port meanwhile.
					const { project } = await (await fetch(`http://127.0.0.1:${this.port}/bloodmoon`, { signal: AbortSignal.timeout(LONG) })).json();
					if (project === this.name()) return;
				} catch {}
			}
			if (i === 5 || !this.said.slice(from).includes("Another program may have the port")) throw new Error(`it does not serve: ${this.said}`);
		}
	}

	name() {
		return JSON.parse(this.first ??= fs.readFileSync(path.join(this.home, "default.project.json"), "utf8")).name;
	}

	/** Ends it at once, as a crash does. */
	async kill() {
		const own = this.process;
		if (!own || own.isMissing || own.exitCode !== null || own.signalCode !== null) return;
		const over = new Promise(done => own.on("exit", done));
		own.kill("SIGKILL");
		await over;
	}

	put(files) {
		put(this.home, files);
	}

	remove(name) {
		fs.rmSync(path.join(this.home, name), { recursive: true });
	}

	move(from, to) {
		fs.renameSync(path.join(this.home, from), path.join(this.home, to));
	}

	/** What `pack` makes of the folder, as a file. */
	pack() {
		const to = path.join(this.home, ".packed.rbxl");
		const { status, stderr } = spawnSync(program, ["pack", this.home, "-o", to], { encoding: "utf8", timeout: LONG });
		if (status !== 0) throw new Error(`pack: ${stderr}`);
		return to;
	}

	builds() {
		return (this.said.match(/Found \d+ error/g) ?? []).length;
	}

	async stop() {
		await this.kill();
		fs.rmSync(this.home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
	}
}

/** Studio with a place: `live_place.luau` in Lune. */
class Studio {
	said = "";
	waiting = [];

	constructor() {
		this.process = spawn(lune(), ["run", path.join(import.meta.dirname, "live_place")], { stdio: ["pipe", "pipe", "pipe"] });
		this.process.stderr.on("data", d => (this.said += d));
		createInterface({ input: this.process.stdout }).on("line", line => {
			if (line.startsWith("= ")) this.waiting.shift()?.done(JSON.parse(line.slice(2)));
			else this.said += `${line}\n`;
		});
		this.process.stdin.on("error", () => {});
		const over = why => {
			for (const { fail } of this.waiting.splice(0)) fail(new Error(why));
		};
		this.process.on("error", e => over(`Lune: ${e.message}`));
		this.process.on("exit", () => over(`Lune has ended: ${this.said}`));
	}

	async send(what) {
		const answer = await new Promise((done, fail) => {
			this.waiting.push({ done, fail });
			this.process.stdin.write(`${JSON.stringify(what)}\n`);
		});
		if (answer.error) throw new Error(answer.error);
		return answer.value;
	}

	/** Puts a program at one of the plugin's ports, or takes away what is there. */
	plug(program, port = PORT) {
		return this.send({ port, to: program?.port });
	}

	/** Runs Luau in there; `w` is the place, as `live_place.luau` has it. */
	run(code) {
		return this.send({ code });
	}

	async state() {
		const state = await this.run("return w.state()");
		for (const name of ["applied", "failed", "lines", "problems"]) state[name] = listOf(state[name]);
		return state;
	}

	async until(holds, why) {
		for (const until = performance.now() + LONG; ; await sleep(20)) {
			const state = await this.state();
			if (await holds(state)) return state;
			if (performance.now() > until) throw new Error(`${why}: ${JSON.stringify(state)}`);
		}
	}

	is(status) {
		return this.until(s => s.status === status, `it is never ${status}`);
	}

	/** Until Luau says yes. */
	sees(code, why = code) {
		return this.until(() => this.run(`return if ${code} then true else false`), `never: ${why}`);
	}

	/** Waits until the place is what `pack` makes of the folder. */
	async same(p) {
		let list;
		for (const until = performance.now() + LONG; ; await sleep(50)) {
			list = listOf(await this.run(`return w.different(${JSON.stringify(p.pack())})`));
			if (list.length === 0) break;
			if (performance.now() > until) throw new Error(`the place is not as in the files:\n${list.slice(0, 20).join("\n")}`);
		}
		const { failed, steps } = await this.state();
		expect(failed.length === 0, `failed: ${failed.join("\n")}`);
		return steps;
	}

	stop() {
		this.process.kill("SIGKILL");
	}
}

/** Connected, with what is asked the first time answered by yes. */
async function connect(s, p) {
	await s.plug(p);
	await s.run("w.open()");
	await s.is("asking");
	await s.run("w.link.answer(true)");
	await s.is("connected");
	await s.same(p);
}

/** Stops the program and starts it again; `meanwhile` is what happens when it is away. */
async function restart(s, p, meanwhile) {
	await p.kill();
	await s.is("looking");
	await meanwhile?.();
	await p.start();
	await s.plug(p);
}

const source = (at, text) => `w.at("${at}") and w.at("${at}").Source == ${JSON.stringify(text)}`;

const CASES = {
	async "Studio is opened later"(s, p) {
		p.put({ "shared/early.luau": "return 0\n" });
		await sleep(QUIET);
		await connect(s, p);
	},
	async "Studio is there first"(s, p) {
		await p.kill();
		await s.run("w.open()");
		await sleep(QUIET);
		expect((await s.state()).status === "looking", "it is not looking");
		await p.start();
		await connect(s, p);
	},
	async "nothing before a yes"(s, p) {
		await s.plug(p);
		await s.run("w.open()");
		const { question } = await s.is("asking");
		p.put({ "shared/a.luau": "return 10\n" });
		p.remove("shared/b.luau");
		await sleep(QUIET);
		expect(question.project === "game" && question.added > 10 && question.removed === 0, `it asks ${JSON.stringify(question)}`);
		expect((await s.run("return #w.game:GetService('ReplicatedStorage'):GetChildren()")) === 0, "something was changed before the yes");
		await s.run("w.link.answer(true)");
		await s.same(p);
	},
	async "the program stops and starts again"(s, p) {
		await connect(s, p);
		const steps = await s.same(p);
		// Nothing is different: nothing is changed.
		await restart(s, p);
		await s.is("connected");
		expect((await s.same(p)) === steps, "something was changed in a place that was up to date");
		await restart(s, p, () => {
			p.put({ "shared/a.luau": "return 11\n", "shared/new.luau": "return 12\n" });
			p.remove("shared/deep");
			p.remove("server/car.model.json");
		});
		await s.is("connected");
		await s.same(p);
	},
	async "what is the person's own"(s, p) {
		await connect(s, p);
		await s.run('w.add("ReplicatedStorage.Kept", "Part", "MinePart") w.add("ReplicatedStorage", "Part", "MineToo")');
		await restart(s, p);
		await s.is("connected");
		await s.same(p);
		await s.run('w.add("ReplicatedStorage.Shared", "Part", "MinePart")');
		p.put({ "shared/a.luau": "return 20\n" });
		await s.sees(source("ReplicatedStorage.Shared.a", "return 20\n"));
		await restart(s, p);
		const { question } = await s.is("asking");
		expect(question.foreign.join() === "ReplicatedStorage.Shared.MinePart", `it asks ${JSON.stringify(question)}`);
		await s.run("w.link.answer(true)");
		await s.sees('w.at("ReplicatedStorage.Shared.MinePart") == nil and w.at("ReplicatedStorage.Kept.MinePart") and w.at("ReplicatedStorage.MineToo")');
		await s.same(p);
	},
	async "the connection breaks while both run"(s, p) {
		await connect(s, p);
		for (let i = 0; i < 5; i++) {
			await s.run("w.cut()");
			p.put({ "shared/a.luau": `return ${30 + i}\n`, [`shared/new${i}.luau`]: "return 0\n" });
			if (i > 0) p.remove(`shared/new${i - 1}.luau`);
			await s.sees(source("ReplicatedStorage.Shared.a", `return ${30 + i}\n`));
			await s.is("connected");
			await s.same(p);
		}
		expect((await s.state()).trees === 1, "it read the whole tree again");
	},
	async "a file goes, or gets another name"(s, p) {
		await connect(s, p);
		p.remove("shared/a.luau");
		await s.same(p);
		p.move("shared/b.luau", "shared/z.luau");
		await s.same(p);
		p.move("shared/deep", "shared/far");
		await s.same(p);
		p.put({ "shared/far/init.luau": "return 6\n" });
		await s.sees('w.at("ReplicatedStorage.Shared.far").ClassName == "ModuleScript"');
		await s.same(p);
		p.remove("shared/far/init.luau");
		await s.same(p);
	},
	async "files of every kind"(s, p) {
		await connect(s, p);
		const part = p => JSON.stringify({ ClassName: "Part", Properties: p });
		for (const files of [
			{ "shared/data.json": '{ "a": [1, 2, "x"] }' },
			{ "shared/data.json": '{ "a": [1, 2, "y"] }', "shared/more.toml": 'a = 1\n[b]\nc = "d"\n' },
			{ "shared/words.csv": "Key,Source,en\nhi,Hi,Hello\n", "shared/read.txt": "one\n" },
			{ "shared/words.csv": "Key,Source,en\nhi,Hi,Hey\n", "shared/read.txt": "two\n" },
			{ "shared/p.model.json": part({ Color: [0, 1, 0], Size: [1, 2, 3] }) },
			{ "shared/p.model.json": part({ Color: [0, 0, 1], CanCollide: false }) },
			{ "shared/p.model.json": part({}) },
			{ "shared/a.meta.json": '{ "attributes": { "x": 1, "y": "z" }, "ignoreUnknownInstances": true }' },
			{ "shared/a.meta.json": '{ "attributes": { "x": 2 } }' },
			{ "server/main.meta.json": '{ "properties": { "Disabled": true, "Tags": ["one", "two"] } }' },
			{ "server/main.meta.json": '{ "properties": { "Tags": ["two"] } }' },
			{ "shared/init.meta.json": "{}" },
			{ "server/car.model.json": FILES["server/car.model.json"].replace("0.5", "0.75").replace('"Ball"', '"Block"') },
		]) {
			p.put(files);
			await s.same(p);
		}
		for (const name of ["shared/data.json", "shared/a.meta.json", "shared/p.model.json"]) p.remove(name);
		await s.same(p);
		// A binary model, and then another one.
		for (const deep of [{ $className: "Folder" }, { $className: "Part", $properties: { Transparency: 0.25 }, In: { $className: "StringValue", $properties: { Value: "v" } } }]) {
			p.put({ "model.project.json": JSON.stringify({ name: "m", tree: { $className: "Model", Deep: deep } }) });
			const { status, stderr } = spawnSync(program, ["pack", path.join(p.home, "model.project.json"), "-o", path.join(p.home, "shared/m.rbxm")], { encoding: "utf8" });
			expect(status === 0, stderr);
			await s.same(p);
		}
	},
	async "references"(s, p) {
		await connect(s, p);
		await s.sees('w.at("ServerScriptService.Server.car").PrimaryPart == w.at("ServerScriptService.Server.car.Body")');
		const car = JSON.parse(FILES["server/car.model.json"]);
		car.Children[1].attributes = { Rojo_Id: "wheel" };
		car.attributes.Rojo_Target_PrimaryPart = "wheel";
		p.put({ "server/car.model.json": JSON.stringify(car) });
		await s.sees('w.at("ServerScriptService.Server.car").PrimaryPart.Name == "Wheel"');
		await s.same(p);
		// What it leads to is made anew.
		car.Children[1].ClassName = "WedgePart";
		delete car.Children[1].Properties;
		p.put({ "server/car.model.json": JSON.stringify(car) });
		await s.sees('w.at("ServerScriptService.Server.car").PrimaryPart.ClassName == "WedgePart"');
		delete car.attributes.Rojo_Target_PrimaryPart;
		p.put({ "server/car.model.json": JSON.stringify(car) });
		await s.sees('w.at("ServerScriptService.Server.car").PrimaryPart == nil');
		await s.same(p);
	},
	async "the project file changes"(s, p) {
		await connect(s, p);
		const project = structuredClone(PROJECT);
		project.tree.Lighting.$properties = { Ambient: [0, 0, 1], Brightness: 1.1 };
		project.tree.Lighting.$attributes = {};
		project.tree.Workspace.Floor.$properties.Material = "Wood";
		project.tree.Workspace.Floor.$properties.Position = [0, 7, 0];
		project.tree.ServerStorage = { Extra: { $path: "shared/deep" } };
		delete project.tree.ServerScriptService;
		p.put({ "default.project.json": JSON.stringify(project) });
		await s.sees('w.at("ServerStorage.Extra.c") and w.at("Workspace.Floor").Position.Y == 7');
		await s.same(p);
		const { applied } = await s.state();
		p.put({ "default.project.json": '{ "name": "game", "tree": ' });
		await sleep(2 * QUIET);
		expect((await s.state()).applied.length === applied.length, "a mistake in the project file was sent");
		expect(p.said.includes("default.project.json"), "the mistake is not said in the terminal");
		p.put({ "default.project.json": JSON.stringify(PROJECT) });
		await s.sees('w.at("ServerScriptService.Server.main")');
		await s.same(p);
	},
	async "a playtest runs"(s, p) {
		await connect(s, p);
		await s.run("seen.is_edit = false");
		p.put({ "shared/a.luau": "return 40\n" });
		await sleep(2 * QUIET);
		expect(!(await s.run(`return ${source("ReplicatedStorage.Shared.a", "return 40\n")}`)), "a running game was changed");
		await s.run("seen.is_edit = true");
		await s.same(p);
	},
	async "a synced script was changed in Studio"(s, p) {
		await connect(s, p);
		await s.run('w.at("ReplicatedStorage.Shared.a").Source = "mine" seen.editors[w.at("ReplicatedStorage.Shared.b")] = "mine"');
		p.put({ "shared/a.luau": "return 50\n", "shared/b.luau": "return 51\n" });
		await s.sees('seen.editors[w.at("ReplicatedStorage.Shared.b")] == "return 51\\n"');
		await s.same(p);
		await s.run('w.at("ReplicatedStorage.Shared.a").Source = "mine" w.at("ReplicatedStorage.Shared.deep.c").Parent = nil');
		await restart(s, p);
		await s.is("connected");
		await s.same(p);
		// Taken away by the person, and then its file changes.
		await s.run('w.at("ReplicatedStorage.Shared.deep").Parent = nil');
		p.put({ "shared/deep/c.luau": "return 52\n" });
		await s.same(p);
	},
	async "two projects at once"(s, p) {
		const other = new Program({ "default.project.json": JSON.stringify({ name: "other", tree: { $className: "DataModel", ReplicatedStorage: { Other: { $path: "src" } } } }), "src/o.luau": "return 0\n" });
		try {
			await other.start();
			await s.plug(p);
			await s.plug(other, PORT + 3);
			await s.run("w.open()");
			await s.is("choosing");
			await s.run('for _, p in w.link.state.choices do if p.name == "other" then w.link.choose(p) end end');
			await s.is("asking");
			await s.run("w.link.answer(true)");
			await s.same(other);
			other.put({ "src/o.luau": "return 1\n" });
			await s.same(other);
			await s.run("w.cut()");
			const state = await s.until(x => x.status === "connected" && x.project, "it does not come back");
			expect(state.project === "other", `it went to ${state.project}`);
		} finally {
			await other.stop();
		}
	},
	async "edits while others are applied"(s, p) {
		await connect(s, p);
		// The editor of an open script takes its time.
		await s.run('seen.editors[w.at("ReplicatedStorage.Shared.a")] = "x"');
		for (let i = 0; i < 60; i++) {
			p.put({ "shared/a.luau": `return ${i}\n`, "shared/deep/c.luau": `return ${i}\n`, [`shared/deep/n${i % 7}.luau`]: `return ${i}\n` });
			if (i % 5 === 4) p.remove(`shared/deep/n${(i - 2) % 7}.luau`);
			await sleep((i % 6) * 8);
		}
		await s.sees(source("ReplicatedStorage.Shared.a", "return 59\n"));
		await s.same(p);
		const { applied, trees } = await s.state();
		expect(applied.every((n, i) => i === 0 || n === applied[i - 1] + 1), `applied in the order ${applied}`);
		expect(trees === 1, "it read the whole tree again");
	},
	async "the socket is cut in the middle of edits"(s, p) {
		await connect(s, p);
		for (let i = 0; i < 40; i++) {
			p.put({ "shared/a.luau": `return ${i}\n`, [`shared/n${i % 5}.luau`]: `return ${i}\n` });
			await sleep((i % 9) * 7);
			if (i % 3 === 0) await s.run("w.cut()");
		}
		await s.sees(source("ReplicatedStorage.Shared.a", "return 39\n"));
		await s.same(p);
	},
	async "the program is killed in the middle of edits"(s, p) {
		await connect(s, p);
		for (let i = 0; i < 5; i++) {
			for (let j = 0; j < 8; j++) {
				p.put({ "shared/a.luau": `return ${i * 8 + j}\n`, [`shared/n${j}.luau`]: `return ${i}\n` });
				await sleep(j * i * 2);
			}
			await p.kill();
			p.put({ "shared/b.luau": `return ${i}\n` });
			await p.start();
			await s.plug(p);
		}
		await s.sees(source("ReplicatedStorage.Shared.a", "return 39\n"));
		await s.is("connected");
		await s.same(p);
	},
	async "the program does not answer any more"(s, p) {
		if (process.platform === "win32") return;
		await connect(s, p);
		p.process.kill("SIGSTOP");
		await s.until(x => x.status !== "connected", "it does not notice");
		p.process.kill("SIGCONT");
		p.put({ "shared/a.luau": "return 60\n" });
		await s.sees(source("ReplicatedStorage.Shared.a", "return 60\n"));
		await s.is("connected");
		await s.same(p);
	},
	async "Studio is closed and opened again"(s, p) {
		await s.run("seen.place_id = 77");
		await connect(s, p);
		await s.run("w.close()");
		p.put({ "shared/a.luau": "return 70\n" });
		await sleep(QUIET);
		expect(await s.run(`return ${source("ReplicatedStorage.Shared.a", "return 1\n")}`), "a closed plugin changed something");
		await s.run("w.open()");
		await s.is("connected");
		await s.same(p);
	},
};

const TYPESCRIPT = {
	"default.project.json": JSON.stringify({
		name: "game",
		tree: { $className: "DataModel", ReplicatedStorage: { TS: { $path: "out/shared" }, include: { $path: "include" } }, ServerScriptService: { TS: { $path: "out/server" } } },
	}),
	"src/shared/a.ts": "export const a = 1;\n",
	"src/shared/b.ts": 'import { a } from "./a";\nexport const b = a;\n',
	"src/shared/deep/c.ts": "export const c = 1;\n",
	"src/server/main.server.ts": 'import { b } from "../shared/b";\nprint(b);\n',
};
const has = (at, text) => `w.at("${at}") and string.find(w.at("${at}").Source, ${JSON.stringify(text)}, 1, true) ~= nil`;

const COMPILED = {
	async "TypeScript: one build is one step for undo"(s, p) {
		await connect(s, p);
		for (let i = 2; i < 7; i++) {
			const [{ steps }, builds] = [await s.state(), p.builds()];
			p.put({ "src/shared/a.ts": `export const a = ${i};\n`, "src/shared/deep/c.ts": `export const c = ${i};\n`, [`src/shared/new${i}.ts`]: `export const n = ${i};\n` });
			await s.sees(has("ReplicatedStorage.TS.a", `local a = ${i}\n`));
			await s.sees(has("ReplicatedStorage.TS.deep.c", `local c = ${i}\n`));
			await s.sees(has(`ReplicatedStorage.TS.new${i}`, `local n = ${i}\n`));
			await s.until(() => p.builds() > builds, "the build does not end");
			await s.same(p);
			// A slow machine may have been seen between two of the files, and then there are two builds.
			const more = (await s.state()).steps - steps;
			expect(more <= p.builds() - builds, `${p.builds() - builds} builds were ${more} steps`);
		}
	},
	async "TypeScript: a build with errors, and its fix"(s, p) {
		await connect(s, p);
		const { applied } = await s.state();
		p.put({ "src/shared/a.ts": 'export const a: number = "x";\n' });
		await s.until(() => p.said.includes("TS2322"), "the error is not found");
		await sleep(2 * QUIET);
		expect((await s.state()).applied.length === applied.length, "a program with an error was sent");
		p.put({ "src/shared/a.ts": "export const a: number = 7;\n" });
		await s.sees(has("ReplicatedStorage.TS.a", "local a = 7\n"));
		await s.same(p);
	},
	async "TypeScript: files go, and get other names"(s, p) {
		await connect(s, p);
		p.move("src/shared/deep", "src/shared/far");
		await s.sees('w.at("ReplicatedStorage.TS.far.c") and not w.at("ReplicatedStorage.TS.deep")');
		await s.same(p);
		p.remove("src/shared/far");
		await s.sees('not w.at("ReplicatedStorage.TS.far.c")');
		await s.same(p);
	},
	async "TypeScript: the program is killed and started again"(s, p) {
		await connect(s, p);
		p.put({ "src/shared/a.ts": "export const a = 80;\n" });
		await sleep(60);
		await restart(s, p, () => p.put({ "src/shared/deep/c.ts": "export const c = 81;\n" }));
		await s.sees(has("ReplicatedStorage.TS.deep.c", "local c = 81\n"));
		await s.sees(has("ReplicatedStorage.TS.a", "local a = 80\n"));
		await s.is("connected");
		await s.same(p);
	},
};

const all = { ...CASES, ...(isLuauOnly ? {} : COMPILED) };
for (const name of names) if (!all[name]) throw new Error(`there is no case "${name}"`);
if (!isLuauOnly && !fs.existsSync(path.join(oracle, "node_modules"))) throw new Error("run `node tests/reference/roblox-ts/setup.mjs` first, or leave out what is compiled with --luau");
if (!fs.existsSync(program)) throw new Error(`there is no program ${program}`);
let wrong = 0;
for (const [name, run] of Object.entries(all)) {
	if (names.length > 0 && !names.includes(name)) continue;
	// Each waits as long as `LONG` for what does not come, and the job in the merge queue ends after 20 minutes.
	if (wrong === 3) {
		console.log("Three are wrong: the others are left out.");
		break;
	}
	const isCompiled = name in COMPILED;
	const p = new Program(isCompiled ? TYPESCRIPT : FILES, isCompiled);
	const s = new Studio();
	const began = performance.now();
	try {
		await p.start();
		await run(s, p);
		console.log(`ok     ${name} (${((performance.now() - began) / 1000).toFixed(1)} s)`);
	} catch (e) {
		wrong++;
		console.log(`WRONG  ${name}: ${e.message}\n${`${p.said}\n${s.said}`.trim().replace(/^/gm, "         ")}`);
	} finally {
		s.stop();
		await p.stop();
	}
}
process.exit(wrong > 0 ? 1 : 0);
