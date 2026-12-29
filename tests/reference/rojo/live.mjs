// node tests/reference/rojo/live.mjs PROGRAM [NAME...]
// Holds `PROGRAM -w --serve` to what a plugin needs of it, whatever is saved and when. Before and after each case the
// messages have to lead to the tree that the server has, and that to what `PROGRAM serve` makes of the same
// folder; and where a case says so, there may be no more messages than builds. With NAMEs only those cases.
// It runs in the merge queue, so nothing here fails because the machine is slow: what has to come is waited for as long as
// `LONG`, and a fixed wait is only there to see something that must not come.
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { decode } from "./msgpack.mjs";
import { Served, freePort, sleep } from "./served.mjs";

const [given, ...names] = process.argv.slice(2);
if (!given) throw new Error("usage: node tests/reference/rojo/live.mjs PROGRAM [NAME...]");
const program = path.resolve(given);
const oracle = path.join(import.meta.dirname, "../roblox-ts");
/** How long something may take that has to come, in milliseconds: so long that only what never comes is late. */
const LONG = 60000;
/** How long it is looked whether something comes that must not. */
const QUIET = 500;
/** For what is removed: Windows keeps what a program that has just ended still has open. */
const PATIENT = { maxRetries: 20, retryDelay: 50 };

const FILES = {
	"package.json": '{ "name": "game" }',
	"default.project.json": JSON.stringify({
		name: "game",
		tree: {
			$className: "DataModel",
			ReplicatedStorage: { TS: { $path: "out/shared" }, include: { $path: "include" } },
			ServerScriptService: { TS: { $path: "out/server" } },
			Workspace: { models: { $path: { optional: "models" } } },
		},
	}),
	"src/shared/a.ts": "export const a = 1;\n",
	"src/shared/b.ts": 'import { a } from "./a";\nexport const b = a;\n',
	"src/shared/deep/c.ts": "export const c = 1;\n",
	"src/shared/deep/d.ts": "export const d = 1;\n",
	"src/server/main.server.ts": 'import { b } from "../shared/b";\nprint(b);\n',
};

/** A project that is compiled and served, and what a plugin would know of it. */
class Live extends Served {
	static async begin(args = []) {
		const home = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-live-"));
		const config = JSON.parse(fs.readFileSync(path.join(oracle, "tsconfig.json"), "utf8"));
		const own = { ...config.compilerOptions, rootDir: "src", outDir: "out" };
		for (const name of ["incremental", "tsBuildInfoFile", "paths", "baseUrl"]) delete own[name];
		put(home, { ...FILES, "tsconfig.json": JSON.stringify({ compilerOptions: own, include: ["src"] }) });
		fs.symlinkSync(path.join(oracle, "node_modules"), path.join(home, "node_modules"), "junction");
		for (let i = 0; ; i++) {
			let s;
			try {
				s = await Live.start(program, ["-w", "--serve", "--port", "PORT", "-p", home, ...args]);
				s.home = home;
				await s.rest();
				await s.join();
				await s.same();
				return s;
			} catch (e) {
				s?.process.kill();
				// The port was free when it was looked for.
				if (i < 5 && e.message.includes("Another program may have the port")) continue;
				fs.rmSync(home, { recursive: true, force: true, ...PATIENT });
				throw e;
			}
		}
	}

	/** Asks until there is an answer. */
	async ask(...what) {
		for (const until = performance.now() + LONG; ; ) {
			const answer = await super.ask(...what);
			if (answer.status !== 0) return answer;
			if (performance.now() > until) throw new Error(`no answer to ${what.join(" ")}`);
		}
	}

	put(files) {
		put(this.home, files);
	}

	remove(name) {
		fs.rmSync(path.join(this.home, name), { recursive: true, ...PATIENT });
	}

	/** On Windows nothing can be renamed while somebody reads it, as the compiler may. */
	async rename(from, to) {
		for (const until = performance.now() + LONG; ; await sleep(20)) {
			try {
				return fs.renameSync(path.join(this.home, from), path.join(this.home, to));
			} catch (e) {
				if (!["EPERM", "EBUSY", "EACCES"].includes(e.code) || performance.now() > until) throw e;
			}
		}
	}

	/** How many builds have begun. */
	builds() {
		return (this.said.match(/Starting compilation in watch mode|File change detected/g) ?? []).length;
	}

	/** Whether no build is on its way. */
	isAtRest() {
		return this.builds() > 0 && (this.said.match(/Found \d+ error/g) ?? []).length === this.builds();
	}

	rest() {
		return this.until(() => this.isAtRest(), "it does not end its build");
	}

	/** Takes in what comes until `holds`. */
	async until(holds, why) {
		for (const until = performance.now() + LONG; ; await sleep(10)) {
			this.take();
			if (holds()) return;
			if (this.isOver) throw new Error("it has ended");
			if (performance.now() > until) throw new Error(why);
		}
	}

	async read() {
		return decode((await this.ask("GET", `/api/read/${this.info.rootInstanceId}`)).body);
	}

	/** Connects as a plugin does: the tree, and then what came after it. */
	async join() {
		const { instances, messageCursor } = await this.read();
		this.known = instances;
		this.cursor = messageCursor;
		// What still comes from the connection before is of no matter.
		const heard = (this.heard = []);
		await this.listen(messageCursor, bytes => heard.push(decode(bytes)));
	}

	/** Does to what is known what the messages say that have come. */
	take() {
		for (const { body } of this.heard?.splice(0) ?? []) {
			for (const m of body.messages) this.apply(m);
			this.cursor = body.messageCursor;
			this.told += body.messages.length;
		}
	}
	told = 0;

	/** Saves `files` and waits until what `holds` shows that all of it has come. No build may come in pieces. */
	async edit(files, holds) {
		await this.rest();
		const [builds, told] = [this.builds(), this.told];
		this.put(files);
		await this.until(() => holds() && this.isAtRest(), "the edit is not there");
		await sleep(QUIET);
		await this.rest();
		// A slow machine may have been seen between two of the files, and then there are two builds.
		const [ran, came] = [this.builds() - builds, this.told - told];
		expect(came >= 1 && came <= ran, `${ran} builds came as ${came} messages`);
	}

	apply({ removed, added, updated }) {
		const drop = id => {
			for (const c of this.known[id]?.Children ?? []) drop(c);
			delete this.known[id];
		};
		for (const id of removed) {
			const above = this.known[this.known[id]?.Parent];
			if (above) above.Children = above.Children.filter(c => c !== id);
			drop(id);
		}
		for (const x of Object.values(added)) this.known[x.Id] = structuredClone(x);
		for (const x of Object.values(added)) {
			const above = this.known[x.Parent];
			if (above && !above.Children.includes(x.Id)) above.Children.push(x.Id);
		}
		for (const u of updated) {
			const x = this.known[u.id];
			x.Name = u.changedName ?? x.Name;
			x.ClassName = u.changedClassName ?? x.ClassName;
			x.Metadata = u.changedMetadata ?? x.Metadata;
			for (const [name, v] of Object.entries(u.changedProperties)) {
				if (v === null) delete x.Properties[name];
				else x.Properties[name] = v;
			}
		}
	}

	/** Waits until what is known is what the server has, and that what another reads from the same folder. */
	async same() {
		for (const until = performance.now() + LONG; ; await sleep(100)) {
			await this.rest();
			try {
				return await this.check();
			} catch (e) {
				if (performance.now() > until) throw e;
			}
		}
	}

	async check() {
		const own = await this.read();
		this.take();
		const root = this.info.rootInstanceId;
		if (!isDeepStrictEqual(tree(this.known, root), tree(own.instances, root))) throw new Error("the messages do not lead to the tree that is read");
		if (own.messageCursor !== this.cursor) throw new Error(`cursor ${own.messageCursor} after messages up to ${this.cursor}`);
		const other = await Served.start(program, ["serve", this.home, "--port", "PORT"]);
		try {
			const at = other.info.rootInstanceId;
			const { instances } = decode((await other.ask("GET", `/api/read/${at}`)).body);
			if (!isDeepStrictEqual(tree(own.instances, root), tree(instances, at))) throw new Error("another server reads something else in the same folder");
		} finally {
			other.stop();
		}
	}

	find(name) {
		return Object.values(this.known).find(x => x.Name === name);
	}

	/** Whether the Luau of the module `name` has `text`. */
	has(name, text) {
		return this.find(name)?.Properties.Source?.String.includes(text) ?? false;
	}

	stop() {
		super.stop();
		if (this.home) fs.rmSync(this.home, { recursive: true, force: true, ...PATIENT });
	}
}

function put(home, files) {
	for (const [name, text] of Object.entries(files)) {
		const to = path.join(home, name);
		fs.mkdirSync(path.dirname(to), { recursive: true });
		fs.writeFileSync(to, text);
	}
}

/** A tree without its ids. */
function tree(all, id) {
	const { Name, ClassName, Properties, Metadata, Children } = all[id];
	const below = Children.map(c => tree(all, c));
	return { Name, ClassName, Properties, Metadata, Children: below.sort((x, y) => (JSON.stringify(x) < JSON.stringify(y) ? -1 : 1)) };
}

const linkOf = at => {
	try {
		return fs.readlinkSync(at);
	} catch {
		return "";
	}
};
const expect = (is, why) => {
	if (!is) throw new Error(why);
};

const CASES = {
	async "the compiler is told of changes"(s) {
		// Where it is not, it asks for the time of every file again and again, and does not say so.
		if (process.platform !== "linux") return;
		const told = () => fs.readdirSync(`/proc/${s.process.pid}/fd`).filter(fd => linkOf(`/proc/${s.process.pid}/fd/${fd}`) === "anon_inode:inotify").length;
		await s.until(() => told() === 3, "of the three that wait for files, the compiler, the server and the types of the map, not all are told by the system");
	},
	async "one file"(s) {
		for (let i = 2; i < 12; i++) await s.edit({ "src/shared/deep/c.ts": `export const c = ${i};\n` }, () => s.has("c", `local c = ${i}\n`));
	},
	async "several files at once"(s) {
		for (let i = 2; i < 12; i++) {
			const files = { "src/shared/a.ts": `export const a = ${i};\n`, "src/shared/deep/c.ts": `export const c = ${i};\n`, "src/shared/deep/d.ts": `export const d = ${i};\n`, [`src/shared/new${i}.ts`]: "export {};\n" };
			await s.edit(files, () => ["a", "c", "d"].every(name => s.has(name, `local ${name} = ${i}\n`)) && s.find(`new${i}`));
		}
	},
	async "an edit while the last one is on its way"(s) {
		for (const wait of [0, 1, 5, 20, 40, 60, 80, 100, 120, 140]) {
			for (let i = 0; i < 6; i++) {
				s.put({ "src/shared/a.ts": `export const a = ${wait * 10 + i};\n`, "src/shared/deep/d.ts": `export const d = ${wait * 10 + i};\n` });
				await sleep(wait);
			}
			await s.until(() => ["a", "d"].every(name => s.has(name, `local ${name} = ${wait * 10 + 5}\n`)), "the last edit is not there");
		}
	},
	async "an error and its repair"(s) {
		const told = s.told;
		s.put({ "src/shared/a.ts": 'export const a: number = "x";\n' });
		await s.until(() => s.said.includes("TS2322") && s.isAtRest(), "the error is not found");
		await sleep(2 * QUIET);
		s.take();
		expect(s.told === told, "a program with an error was sent");
		await s.edit({ "src/shared/a.ts": "export const a: number = 7;\n" }, () => s.has("a", "local a = 7\n"));
	},
	async "a file goes, a folder gets another name"(s) {
		s.remove("src/shared/deep/d.ts");
		await s.until(() => !s.find("d"), "it is still there");
		await s.rename("src/shared/deep", "src/shared/far");
		await s.until(() => s.find("far") && !s.find("deep"), "the folder has its old name");
	},
	async "files that are not compiled"(s) {
		s.put({ "src/shared/a.meta.json": '{ "ignoreUnknownInstances": true }' });
		await s.until(() => s.find("a").Metadata?.ignoreUnknownInstances, "what is said of a file is not there");
		s.put({ "src/shared/part.model.json": '{ "ClassName": "Part", "Children": [{ "Name": "x", "ClassName": "Folder" }] }' });
		await s.until(() => s.find("part"), "the model is not there");
		// Not in the output: nobody but the system tells of it.
		s.put({ "models/m.model.json": '{ "ClassName": "Model" }' });
		await s.until(() => s.find("m"), "the model beside the output is not there");
		s.remove("src/shared/part.model.json");
		await s.until(() => !s.find("part"), "the model is still there");
	},
	async "one connects in the middle"(s) {
		for (let i = 0; i < 20; i++) {
			s.put({ "src/shared/a.ts": `export const a = ${100 + i};\n`, "src/shared/deep/d.ts": `export const d = ${100 + i};\n` });
			await sleep(i * 9);
			s.socket.close();
			await s.join();
			await sleep(i % 4 === 0 ? 700 : 100);
		}
		// Whatever it missed or not, it has to end where all are.
		await s.until(() => ["a", "d"].every(name => s.has(name, `local ${name} = 119\n`)), "the last edit is not there");
	},
	async "the output goes and comes back"(s) {
		s.remove("out");
		await sleep(QUIET);
		s.put({ "src/shared/a.ts": "export const a = 55;\n" });
		await s.until(() => s.has("a", "local a = 55\n"), "the output is not back");
	},
	async "the types of the map"(s) {
		const at = path.join(s.home, "src/tree.d.ts");
		const map = name => ({ "default.project.json": FILES["default.project.json"].replace('"models":', `"${name}":{"$className":"Part"},"models":`) });
		const says = name => fs.readFileSync(at, "utf8").includes(`readonly ${name}: Part;`);
		s.put(map("Door"));
		await s.until(() => s.find("Door"), "the part is not there");
		await sleep(QUIET);
		expect(!fs.existsSync(at), "it was written, and nobody asked for it");
		const made = spawnSync(program, ["tree", s.home], { encoding: "utf8" });
		expect(made.status === 0 && says("Door"), made.stderr);
		s.put(map("Gate"));
		await s.until(() => says("Gate") && s.find("Gate"), "it is not as the map is");
		fs.rmSync(at);
		await s.until(() => s.isAtRest(), "the build without it does not end");
	},
	async "Ctrl+C"(s) {
		// There Node can only end a program, not send it this.
		if (process.platform === "win32") return;
		const over = new Promise(done => s.process.on("exit", () => done(true)));
		s.process.kill("SIGINT");
		expect(await Promise.race([over, sleep(LONG)]), "it goes on");
		s.isGone = true;
	},
	async "a port that is taken, when none was asked for"(s) {
		const other = net.createServer();
		// Whoever has it, it is taken then.
		await new Promise(done => other.on("error", done).listen(34872, "127.0.0.1", done));
		const p = spawn(program, ["serve", s.home], { stdio: ["ignore", "ignore", "pipe"] });
		try {
			let said = "";
			p.stderr.on("data", d => (said += d));
			for (const until = performance.now() + LONG; !/ at localhost:\d+|error/.test(said); await sleep(20)) expect(performance.now() < until, "it says nothing");
			// Others on this machine may have all five.
			expect(/ at localhost:3487[3-6]\b/.test(said) || said.includes("ports from 34872 on"), said);
		} finally {
			p.kill();
			other.close();
		}
	},
	async "what cannot be done is said before anything is built"(s) {
		const run = (...args) => spawnSync(program, ["-p", s.home, ...args], { encoding: "utf8", timeout: LONG });
		const port = String(s.port);
		for (const [args, said] of [
			[["-w", "--serve", "--port", port], "Another program may have the port"],
			[["-w", "--serve", "--port", "x"], "x is no port"],
			[["-w", "--serve", "--address", "here"], "here is no IP address"],
			[["-w", "--serve", "--port"], "--port needs a value"],
			[["--serve"], "--serve goes with -w"],
			[["-w", "--serve", "--rojo", "none.project.json", "--port", String(await freePort())], "none.project.json"],
		]) {
			const { status, stdout, stderr } = run(...args);
			expect(status === 1 && (stdout + stderr).includes(said) && !stdout.includes("Found"), `${args.join(" ")}: ${status} ${stdout}${stderr}`);
		}
	},
};

let wrong = 0;
for (const [name, run] of Object.entries(CASES)) {
	if (names.length > 0 && !names.includes(name)) continue;
	let s;
	try {
		s = await Live.begin();
		await run(s);
		if (!s.isGone) await s.same();
		console.log(`ok     ${name}`);
	} catch (e) {
		wrong++;
		console.log(`WRONG  ${name}: ${e.message}\n${(s?.said ?? "").replace(/^/gm, "         ")}`);
	} finally {
		s?.stop();
	}
}
process.exit(wrong > 0 ? 1 : 0);
