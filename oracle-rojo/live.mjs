// node oracle-rojo/live.mjs PROGRAM [NAME...]
// Holds `PROGRAM -w --serve` to what a plugin needs of it, whatever is saved and when. After each case the
// messages have to lead to the tree that the server has, and that to what `PROGRAM serve` makes of the same
// folder; and where a case says so, one build has to have come as one message. With NAMEs only those cases.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { decode } from "./msgpack.mjs";
import { Served, freePort, sleep } from "./served.mjs";

const [given, ...names] = process.argv.slice(2);
if (!given) throw new Error("usage: node oracle-rojo/live.mjs PROGRAM [NAME...]");
const program = path.resolve(given);
const oracle = path.join(import.meta.dirname, "..", "oracle");
/** How long after the last message a case is over, and how long it may take to give the first. */
const QUIET = 500;
const PATIENCE = 4000;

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
		const s = await Live.start(program, ["-w", "--serve", "--port", "PORT", "-p", home, ...args]);
		Object.assign(s, { home, heard: [] });
		await s.builds(1);
		await s.join();
		return s;
	}

	put(files) {
		put(this.home, files);
	}

	remove(name) {
		fs.rmSync(path.join(this.home, name), { recursive: true });
	}

	/** Waits until so many builds are over. */
	async builds(n) {
		for (let i = 0; (this.said.match(/Found \d+ error/g) ?? []).length < n; i++) {
			if (this.isOver || i > 1000) throw new Error(`it does not build: ${this.said}`);
			await sleep(20);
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
		await this.listen(messageCursor, bytes => this.heard.push(decode(bytes)));
	}

	/** Waits until no more messages come, and does to what is known what they say. Answers how many came. */
	async settle(patience = PATIENCE) {
		for (let waited = 0; waited < patience && this.heard.length === 0; waited += 25) await sleep(25);
		for (let n = -1; n !== this.heard.length; await sleep(QUIET)) n = this.heard.length;
		const packets = this.heard.splice(0);
		for (const { body } of packets) {
			for (const m of body.messages) this.apply(m);
			this.cursor = body.messageCursor;
		}
		return packets.reduce((n, p) => n + p.body.messages.length, 0);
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

	/** Whether what is known is what the server has, and that what another reads from the same folder. */
	async check() {
		const own = await this.read();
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

	source(name) {
		return Object.values(this.known).find(x => x.Name === name)?.Properties.Source?.String;
	}

	stop() {
		super.stop();
		if (this.home) fs.rmSync(this.home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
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
		expect(told() === 2, `${told()} of the two that wait for files, the compiler and the server, are told by the system`);
	},
	async "one file"(s) {
		for (let i = 2; i < 12; i++) {
			s.put({ "src/shared/deep/c.ts": `export const c = ${i};\n` });
			const n = await s.settle();
			expect(n === 1, `one build came as ${n} messages`);
			expect(s.source("c").includes(`local c = ${i}`), "the edit is not there");
		}
	},
	async "several files at once"(s) {
		for (let i = 2; i < 12; i++) {
			s.put({ "src/shared/a.ts": `export const a = ${i};\n`, "src/shared/deep/c.ts": `export const c = ${i};\n`, "src/shared/deep/d.ts": `export const d = ${i};\n`, [`src/shared/new${i}.ts`]: "export {};\n" });
			const n = await s.settle();
			expect(n === 1, `one build came as ${n} messages`);
		}
	},
	async "an edit while the last one is on its way"(s) {
		for (const wait of [0, 1, 5, 20, 40, 60, 80, 100, 120, 140]) {
			for (let i = 0; i < 6; i++) {
				s.put({ "src/shared/a.ts": `export const a = ${wait * 10 + i};\n`, "src/shared/deep/d.ts": `export const d = ${wait * 10 + i};\n` });
				await sleep(wait);
			}
			await s.settle();
			expect(s.source("a").includes(`local a = ${wait * 10 + 5}`), "the last edit is not there");
		}
	},
	async "an error and its repair"(s) {
		s.put({ "src/shared/a.ts": 'export const a: number = "x";\n' });
		await s.builds(2);
		expect((await s.settle(1000)) === 0, "a program with an error was sent");
		s.put({ "src/shared/a.ts": "export const a: number = 7;\n" });
		expect((await s.settle()) === 1, "the repair did not come as one message");
	},
	async "a file goes, a folder gets another name"(s) {
		s.remove("src/shared/deep/d.ts");
		await s.settle();
		expect(!s.source("d"), "it is still there");
		fs.renameSync(path.join(s.home, "src/shared/deep"), path.join(s.home, "src/shared/far"));
		await s.settle();
		expect(Object.values(s.known).some(x => x.Name === "far") && !Object.values(s.known).some(x => x.Name === "deep"), "the folder has its old name");
	},
	async "files that are not compiled"(s) {
		s.put({ "src/shared/a.meta.json": '{ "ignoreUnknownInstances": true }' });
		await s.settle();
		s.put({ "src/shared/part.model.json": '{ "ClassName": "Part", "Children": [{ "Name": "x", "ClassName": "Folder" }] }' });
		await s.settle();
		// Not in the output: nobody but the system tells of it.
		s.put({ "models/m.model.json": '{ "ClassName": "Model" }' });
		await s.settle();
		for (const name of ["part", "m"]) expect(Object.values(s.known).some(x => x.Name === name), `${name} is not there`);
		s.remove("src/shared/part.model.json");
		await s.settle();
	},
	async "one connects in the middle"(s) {
		for (let i = 0; i < 20; i++) {
			s.put({ "src/shared/a.ts": `export const a = ${100 + i};\n`, "src/shared/deep/d.ts": `export const d = ${100 + i};\n` });
			await sleep(i * 9);
			s.socket.close();
			await sleep(0);
			s.heard = [];
			await s.join();
			// Whatever it missed or not, it has to end where all are.
			await s.settle(400);
			await sleep(i % 4 === 0 ? 300 : 0);
		}
		await s.settle(1000);
		expect(s.source("a").includes("local a = 119"), "the last edit is not there");
	},
	async "the output goes and comes back"(s) {
		s.remove("out");
		await s.settle();
		s.put({ "src/shared/a.ts": "export const a = 55;\n" });
		await s.settle();
	},
	async "Ctrl+C"(s) {
		const over = new Promise(done => s.process.on("exit", (code, signal) => done([code, signal])));
		s.process.kill("SIGINT");
		expect(await Promise.race([over, sleep(1000)]), "it goes on");
		s.isGone = true;
	},
	async "what cannot be done is said before anything is built"(s) {
		const run = (...args) => spawnSync(program, ["-p", s.home, ...args], { encoding: "utf8", timeout: 10000 });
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
	const s = await Live.begin();
	try {
		await run(s);
		if (!s.isGone) await s.check();
		console.log(`ok     ${name}`);
	} catch (e) {
		wrong++;
		console.log(`WRONG  ${name}: ${e.message}\n${s.said.replace(/^/gm, "         ")}`);
	} finally {
		s.stop();
	}
}
process.exit(wrong > 0 ? 1 : 0);
