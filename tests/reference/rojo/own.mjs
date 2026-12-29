// node tests/reference/rojo/own.mjs PROGRAM [NAME...]
// Holds `PROGRAM serve` to what `docs/studio.md` promises our own plugin: talks to it as that does, saves files, and looks at
// each packet and at what the terminal says. With NAMEs only those cases. Lune reads the models, if it is on the PATH.
// It runs in the merge queue, so nothing here fails because the machine is slow: what has to come is waited for as long
// as `LONG`, and a fixed wait is only there to see something that must not come. What is saved while the program is stopped
// for a moment is one change: a case that counts changes waits for each before it saves again, and saves with `put`.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { decode } from "./msgpack.mjs";
import { referents, unpack } from "./rbxm.mjs";
import { Served, sleep } from "./served.mjs";

const [given, ...names] = process.argv.slice(2);
if (!given) throw new Error("usage: node tests/reference/rojo/own.mjs PROGRAM [NAME...]");
const program = path.resolve(given);
const LONG = 60000;
const QUIET = 400;

const FILES = {
	"default.project.json": {
		name: "game",
		servePlaceIds: [12, 34],
		gameId: 5,
		tree: {
			$className: "DataModel",
			ReplicatedStorage: { $attributes: { own: true }, src: { $path: "src" } },
			Lighting: { $properties: { ClockTime: 0.5, Technology: "Future", Ambient: [1, 0, 0] } },
			Workspace: { Block: { $className: "Part", $properties: { Anchored: true, Position: [1, 2, 3], Color: [1, 0, 0] } } },
		},
	},
	"src/a.luau": "return 1",
	"src/b.server.luau": "print(1)",
	"src/union.model.json": { ClassName: "UnionOperation", Properties: { MeshData2: { SharedString: "AQID" }, ChildData: { BinaryString: "AP8=" } } },
	"src/box.model.json": { ClassName: "Model", Children: [{ Name: "v", ClassName: "StringValue", Properties: { Value: "one" } }] },
};

function put(home, files) {
	for (const [name, text] of Object.entries(files)) {
		const to = path.join(home, name);
		fs.mkdirSync(path.dirname(to), { recursive: true });
		fs.writeFileSync(to, typeof text === "string" ? text : JSON.stringify(text));
	}
}

/** Saves `files` in `home` as editors do that write a new file and give it the name: nobody ever finds half of one. */
function putWhole(home, files) {
	for (const [name, text] of Object.entries(files)) {
		put(`${home}.new`, { file: text });
		fs.mkdirSync(path.dirname(path.join(home, name)), { recursive: true });
		fs.renameSync(path.join(`${home}.new`, "file"), path.join(home, name));
	}
}

const expect = (is, why) => {
	if (!is) throw new Error(typeof why === "string" ? why : JSON.stringify(why));
};
const same = (x, y) => expect(isDeepStrictEqual(x, y), `${JSON.stringify(x)}\n         is not\n         ${JSON.stringify(y)}`);

/** A packet taken apart. */
function open(bytes) {
	const b = Buffer.from(bytes);
	const from = 4 + b.readUInt32LE(0);
	const json = JSON.parse(b.toString("utf8", 4, from));
	const part = ([at, length]) => {
		expect(from + at + length <= b.length, "a range goes past the end");
		return b.subarray(from + at, from + at + length);
	};
	const nodes = json.nodes.map(n => (n.source ? { ...n, source: part(n.source).toString() } : n));
	return { ...json, nodes, model: json.model && part(json.model), size: b.length };
}

/** The attributes of `text`, each as the bytes it has, by name. Only the kinds that these projects have. */
function attributes(text = "") {
	const b = Buffer.from(text, "latin1");
	const all = {};
	for (let at = 4; at < b.length; ) {
		const from = at + 4 + b.readUInt32LE(at);
		const name = b.toString("latin1", at + 4, from);
		const size = { 0x02: () => 4 + b.readUInt32LE(from + 1), 0x03: () => 1, 0x06: () => 8, 0x0f: () => 12, 0x11: () => 12 }[b[from]];
		expect(size, `${name} is an attribute of the kind ${b[from]}`);
		at = from + 1 + size();
		all[name] = b.toString("latin1", from, at);
	}
	return all;
}

/** By the id of a node, what the model has of it: `{ class, NAME: text }`, for the properties that are texts. */
function held(model) {
	const [types, all] = [new Map(), new Map()];
	if (!model) return all;
	const text = (b, at) => [b.toString("latin1", at + 4, at + 4 + b.readUInt32LE(at)), at + 4 + b.readUInt32LE(at)];
	for (const { name, data } of unpack(model).chunks) {
		if (name === "INST") {
			const [of, at] = text(data, 4);
			const ids = referents(data, at + 5, data.readUInt32LE(at + 1));
			types.set(data.readUInt32LE(0), ids);
			for (const id of ids) all.set(id, { class: of });
		} else if (name === "PROP") {
			let [called, at] = text(data, 4);
			if (data[at++] !== 1) continue;
			for (const id of types.get(data.readUInt32LE(0))) [all.get(id)[called], at] = text(data, at);
		} else if (name === "PRNT") {
			const n = data.readUInt32LE(1);
			const [children, parents] = [referents(data, 5, n), referents(data, 5 + 4 * n, n)];
			children.forEach((id, i) => parents[i] >= 0 && (all.get(parents[i]).values = all.get(id).AttributesSerialize));
		}
	}
	const top = [...all.values()].filter(x => x.Name !== "Values");
	return new Map(top.map(({ Name, ...x }) => [Name, x]));
}

/** What a plugin of ours knows, and its connection. */
class Own extends Served {
	static async begin(files = FILES) {
		const home = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-own-"));
		put(home, files);
		for (let i = 0; ; i++) {
			try {
				const s = await Own.start(program, ["serve", home, "--port", "PORT"]);
				s.home = home;
				s.hello = JSON.parse((await s.ask("GET", "/bloodmoon")).body);
				return s;
			} catch (e) {
				if (i < 5 && e.message.includes("Another program may have the port")) continue;
				fs.rmSync(home, { recursive: true, force: true });
				throw e;
			}
		}
	}

	stop() {
		super.stop();
		for (const home of [this.home, `${this.home}.new`]) fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
	}

	put(files) {
		putWhole(this.home, files);
	}

	/** Saves `files`, and waits until that is change `number`. */
	async change(number, files) {
		this.put(files);
		await this.until(async () => open((await this.ask("GET", "/bloodmoon/tree")).body).number >= number, `change ${number} does not come`);
	}

	/** An answer may take as long as all else. */
	raw(bytes) {
		return super.raw(bytes, LONG);
	}

	async until(holds, why) {
		for (const until = performance.now() + LONG; ; await sleep(5)) {
			const got = await holds();
			if (got) return got;
			if (this.isOver) throw new Error("it has ended");
			if (performance.now() > until) throw new Error(why);
		}
	}

	/** Reads the whole tree and forgets what was known. */
	async tree() {
		const packet = open((await this.ask("GET", "/bloodmoon/tree")).body);
		this.known = new Map();
		this.apply(packet);
		return packet;
	}

	/** Listens to what comes after `after`: `packets` and `texts` get it. */
	follow(after, session = this.hello.session) {
		this.packets = [];
		this.texts = [];
		this.closed = undefined;
		const { packets, texts } = this;
		const socket = (this.socket = new WebSocket(`ws://localhost:${this.port}/bloodmoon/changes?session=${session}&after=${after}`));
		socket.binaryType = "arraybuffer";
		socket.onmessage = e => (typeof e.data === "string" ? texts.push(JSON.parse(e.data)) : packets.push(open(e.data)));
		socket.onclose = e => socket === this.socket && (this.closed = e.code);
		return new Promise((done, fail) => ((socket.onopen = done), (socket.onerror = () => fail(new Error("no socket")))));
	}

	/** The next packet, applied and answered. */
	async next(more = {}) {
		await this.until(() => this.packets.length > 0, "no packet comes");
		const packet = this.packets.shift();
		this.apply(packet);
		this.say({ applied: packet.number, ms: 1, ...more });
		return packet;
	}

	say(what) {
		this.socket.send(typeof what === "string" ? what : JSON.stringify(what));
	}

	apply({ number, removed, nodes, model }) {
		const drop = id => {
			expect(this.known.delete(id), `${id} is removed and was not there`);
			for (const [k, n] of [...this.known]) if (n.parent === id) drop(k);
		};
		for (const id of removed) drop(id);
		const inModel = held(model);
		for (const e of nodes) {
			const is = e.new || e.class !== undefined;
			if (e.new) expect(!this.known.has(e.id) && (e.parent === undefined || this.known.has(e.parent)), `${e.id} is new`);
			const n = is ? { parent: e.new ? e.parent : this.known.get(e.id).parent, keepsUnknown: false, source: undefined, properties: {}, refs: {} } : this.known.get(e.id);
			expect(n, `${e.id} is not there`);
			for (const key of ["name", "class", "keepsUnknown", "source"]) if (e[key] !== undefined) n[key] = e[key];
			const x = inModel.get(e.id);
			expect(!e.set || x, `${e.id} is not in the model`);
			const beside = attributes(x?.values);
			for (const name of e.set ?? []) n.properties[name] = { Attributes: x.AttributesSerialize }[name] ?? x[name] ?? beside[name] ?? "";
			// With a value too, that is the default: the project says nothing of it.
			for (const name of e.cleared ?? []) (delete n.properties[name], delete n.refs[name]);
			Object.assign(n.refs, e.refs);
			for (const [name, to] of Object.entries(n.refs)) if (to === "") delete n.refs[name];
			this.known.set(e.id, n);
		}
		this.number = number;
	}

	find(name) {
		return [...this.known].find(([, n]) => n.name === name)?.[0];
	}

	/** Waits until the terminal says `text`. */
	hears(text) {
		return this.until(() => this.said.includes(text), `the terminal does not say: ${text}`);
	}
}

/** Runs `code` in Lune with the model at `path`, as `model`. Answers what it prints, or nothing without Lune. */
function lune(home, model, code) {
	const [at, script] = [path.join(home, "packet.rbxm"), path.join(home, "read.luau")];
	fs.writeFileSync(at, model);
	fs.writeFileSync(script, `local model = {}\nfor _, x in require("@lune/roblox").deserializeModel(require("@lune/fs").readFile(${JSON.stringify(at)})) do model[x.Name] = x end\n${code}`);
	const { error, status, stdout, stderr } = spawnSync("lune", ["run", script], { encoding: "utf8", timeout: LONG });
	fs.rmSync(at);
	fs.rmSync(script);
	if (error?.code === "ENOENT") return undefined;
	expect(status === 0, `Lune: ${stderr}`);
	return stdout.trim().split("\n");
}

/** A frame of a client, as nobody should write one. */
const frame = (first, length, content = "") => Buffer.concat([Buffer.from([first, ...length, 0, 0, 0, 0]), Buffer.from(content)]);

const CASES = {
	async "who is there"(s) {
		const { version, session, ...rest } = s.hello;
		same(rest, { protocol: 1, project: "game", placeIds: [12, 34], gameId: 5 });
		expect(typeof version === "string" && /^[0-9a-f-]{36}$/.test(session), s.hello);
		for (const [method, at, status] of [["POST", "/bloodmoon", 404], ["GET", "/bloodmoon/none", 404], ["GET", "/bloodmoon/changes", 400]]) {
			const answer = await s.ask(method, at);
			expect(answer.status === status && JSON.parse(answer.body).error, `${method} ${at}: ${answer.status}`);
		}
	},
	async "the whole tree"(s) {
		const { nodes, model, number, removed } = await s.tree();
		same([number, removed, nodes[0].name, nodes[0].class, nodes[0].parent], [0, [], "game", "DataModel", undefined]);
		const by = name => nodes.find(n => n.name === name);
		same([by("a").source, by("a").set, by("b").source, by("b").set], ["return 1", undefined, "print(1)", ["RunContext"]]);
		await s.hears("Lighting.Technology");
		expect(/warning bloodmoon: .*default\.project\.json: Lighting: Lighting\.Technology/.test(s.said), s.said);
		const [light, store, block, union] = ["Lighting", "ReplicatedStorage", "Block", "union"].map(name => by(name).id);
		const printed = lune(
			s.home,
			model,
			`local function values(id) return model[id]:FindFirstChild("Values") end
			print(model["${light}"].ClassName, values("${light}"):GetAttribute("ClockTime"), values("${light}"):GetAttribute("Ambient"))
			print(model["${store}"].ClassName, model["${store}"]:GetAttribute("own"), values("${store}") == nil)
			local block = model["${block}"]
			print(block.ClassName, block.Anchored, block.Color, values("${block}"):GetAttribute("Position"))
			print(model["${union}"].ClassName, #model["${union}"].MeshData2, #model["${union}"].ChildData)`,
		);
		if (!printed) return console.log("       without Lune: the model is not read");
		same(printed.map(line => line.split(/\s+/).join(" ")), ["Folder 0.5 <Color3(1, 0, 0)>", "Folder true true", "Part true <Color3(1, 0, 0)> <Vector3(1, 2, 3)>", "UnionOperation 3 2"]);
	},
	async "a change of code, and what Studio says of it"(s) {
		await s.hears("shows what is served.\n");
		await s.tree();
		await s.hears("Lighting.Technology");
		const before = s.said;
		await s.follow(0);
		s.put({ "src/a.luau": "return 'é'" });
		const { nodes, model, removed, number } = await s.next();
		same([number, removed, nodes, model], [1, [], [{ id: s.find("a"), source: "return 'é'" }], undefined]);
		await s.hears(" ms: a\n");
		s.put({ "src/a.luau": "return 3" });
		await s.next({ failed: [{ id: s.find("a"), what: "it is\u001b locked" }, { id: "99999", what: "gone" }] });
		await s.hears("but for 2 that failed");
		await s.hears(`${path.join(fs.realpathSync(s.home), "src/a.luau").replaceAll("\\", "/")}: a: it is  locked\n`);
		await s.hears("warning bloodmoon: Studio: gone\n");
		const said = s.said.slice(before.length).trim().split("\n").filter(line => !line.includes("Lighting.Technology"));
		same(said.length, 4);
		s.say({ here: 2 });
		same(await s.until(() => s.texts.shift(), "no answer"), { here: 2 });
	},
	async "a plugin that was away goes on where it was"(s) {
		await s.tree();
		await s.follow(0);
		s.put({ "src/a.luau": "return 'x'" });
		await s.next();
		s.socket.close();
		for (const text of ["2", "3", "4"]) await s.change(Number(text), { "src/a.luau": `return ${text}` });
		await s.follow(1);
		for (const text of ["2", "3", "4"]) same((await s.next()).nodes[0].source, `return ${text}`);
		await s.follow(s.number);
		await sleep(QUIET);
		same([s.packets.length, s.texts.length], [0, 0]);
	},
	async "another session, or a change that is not there"(s) {
		for (const [after, session] of [[0, "0b3b1c0e-0000-4000-8000-000000000000"], [5, s.hello.session]]) {
			await s.follow(after, session);
			await s.until(() => s.closed !== undefined, "it stays open");
			same([s.texts, s.packets, s.closed], [[{ again: true }], [], 1000]);
		}
	},
	async "Rojo's plugin at the same time"(s) {
		const heard = [];
		await s.listen(0, bytes => heard.push(decode(bytes)));
		await s.tree();
		await s.follow(0);
		s.put({ "src/a.luau": "return 'both'" });
		await s.next();
		await s.until(() => heard.length === 1, "Rojo's plugin hears nothing");
		same(Object.values(heard[0].body.messages[0].updated)[0].changedProperties, { Source: { String: "return 'both'" } });
	},
	async "strangers and noise"(s) {
		// With `close`, as an answer that leaves the connection open is only known to be over after `LONG`.
		const good = { Upgrade: "websocket", Connection: "Upgrade, close", "Sec-WebSocket-Version": "13", "Sec-WebSocket-Key": "dGhlIHNhbXBsZSBub25jZQ==" };
		for (const headers of [{ Host: "evil.com" }, { Origin: "http://evil.com" }, { Origin: "null" }, { Host: undefined }]) {
			for (const at of ["/bloodmoon", "/bloodmoon/tree", `/bloodmoon/changes?session=${s.hello.session}&after=0`]) {
				const { status, body } = await s.ask("GET", at, { headers: { ...good, ...headers } });
				same([status, body.toString()], [404, "Not Found"]);
			}
		}
		const at = `/bloodmoon/changes?session=${s.hello.session}&after=0`;
		same((await s.ask("GET", at, { headers: good })).status, 101);
		for (const query of ["", "?", "?session=", "?after=0", `?session=${s.hello.session}&after=-1`, `?session=${s.hello.session}&after=${"9".repeat(40)}`]) {
			same((await s.ask("GET", `/bloodmoon/changes${query}`, { headers: good })).status, 400);
		}
		const head = `GET ${at} HTTP/1.1\r\n${Object.entries({ Host: `localhost:${s.port}`, ...good }).map(([k, v]) => `${k}: ${v}\r\n`).join("")}\r\n`;
		const noise = Array.from({ length: 40 }, (_, i) => Buffer.from(Array.from({ length: 200 }, (_, k) => (Math.imul(i * 200 + k + 1, 2654435761) >>> 24) & 255)));
		for (const bytes of [
			frame(0x81, [0xff, 0x7f, 255, 255, 255, 255, 255, 255, 255]),
			frame(0x81, [0xff, 0, 0, 0, 0, 0, 0xff, 0xff, 0xff], "{"),
			frame(0x81, [0x85], "{\"a"),
			frame(0x81, [0x85], "[[[[["),
			frame(0x81, [0x81], "\xff"),
			frame(0x81, [5], "hello"),
			...noise,
		]) {
			await new Promise(done => {
				const socket = net.connect(s.port, "127.0.0.1", () => {
					socket.write(head);
					socket.write(bytes);
					setTimeout(() => (socket.destroy(), done()), 15);
				});
				socket.on("error", done);
			});
		}
		await s.tree();
		await s.follow(0);
		for (const text of ["", "{", "[]", '{"applied":7}', '{"applied":"x","failed":3}', '{"applied":0,"failed":[1,null,{"id":[]}]}', "[".repeat(100000)]) s.say(text);
		s.say({ here: 0 });
		same(await s.until(() => s.texts.shift(), "it does not answer any more"), { here: 0 });
	},
	async "localhost by both of its addresses"(s) {
		if (!Object.values(os.networkInterfaces()).flat().some(i => i.address === "::1")) return console.log("       this machine has no ::1");
		const hello = Buffer.from(`GET /bloodmoon HTTP/1.1\r\nHost: localhost:${s.port}\r\nConnection: close\r\n\r\n`);
		const { status, body } = await s.raw(hello, LONG, "::1");
		same([status, JSON.parse(body)], [200, s.hello]);
		// Another program has the port there: that is none of the person's business.
		const other = net.createServer(socket => socket.end());
		await new Promise(done => other.listen(0, "::1", done));
		const { port } = other.address();
		const beside = await Own.start(program, ["serve", s.home, "--port", `${port}`], undefined, port).catch(e => (other.close(), Promise.reject(e)));
		try {
			expect(!/error|warning.*(address|port)|taken/i.test(beside.said), beside.said);
		} finally {
			beside.process.kill();
			other.close();
		}
	},
	async "the packets lead to the tree, whatever is saved"(s) {
		await s.tree();
		await s.follow(0);
		// Here files are also saved in place, and read when half of one is there.
		const save = files => (below(2) ? s.put(files) : put(s.home, files));
		// The same numbers each time.
		let seed = 7;
		const below = n => (seed = (Math.imul(seed, 48271) >>> 0) % 2147483647) % n;
		const project = FILES["default.project.json"];
		const steps = [
			() => save({ [`src/${"abc"[below(3)]}.luau`]: `return ${below(1000)}` }),
			() => save({ [`src/deep${below(2)}/${"xy"[below(2)]}.server.luau`]: `print(${below(1000)})` }),
			() => save({ [`src/deep${below(2)}/init.luau`]: `return ${below(1000)}` }),
			() => fs.rmSync(path.join(s.home, `src/deep${below(2)}`), { recursive: true, force: true }),
			() => fs.rmSync(path.join(s.home, `src/deep${below(2)}/init.luau`), { force: true }),
			() => save({ "src/box.model.json": { ClassName: "Model", Children: Array.from({ length: below(4) }, (_, i) => ({ Name: `v${below(2) + i}`, ClassName: "StringValue", Properties: below(3) ? { Value: String(below(9)) } : {} })) } }),
			() => save({ "src/a.meta.json": below(2) ? { ignoreUnknownInstances: below(2) === 1, attributes: { n: `x${below(5)}`, Rojo_Id: "a" } } : {} }),
			() => save({ "src/link.model.json": { ClassName: "ObjectValue", Attributes: below(2) ? { Rojo_Target_Value: { String: "a" } } : {} } }),
			() => save({ "src/union.model.json": { ClassName: "UnionOperation", Properties: { ChildData: { BinaryString: Buffer.from(String(below(5))).toString("base64") } }, Children: [{ Name: "in", ClassName: "Folder" }] } }),
			() => save({ "default.project.json": { ...project, tree: { ...project.tree, Lighting: { $properties: below(3) ? { TimeOfDay: `${10 + below(9)}:00:00` } : {} }, ...(below(2) ? { SoundService: {} } : {}) } } }),
		];
		for (let i = 0; i < 120; i++) {
			for (let k = below(3); k >= 0; k--) steps[below(steps.length)]();
			await sleep(below(4) ? 25 : 120);
			while (s.packets.length > 0) await s.next();
		}
		const at = s;
		for (const until = performance.now() + LONG; ; await sleep(200)) {
			while (at.packets.length > 0) await at.next();
			const [mine, number] = [new Map(at.known), at.number ?? 0];
			await at.tree();
			const theirs = at.known;
			at.known = mine;
			if (at.number === number && isDeepStrictEqual([...mine].sort(), [...theirs].sort())) break;
			at.number = number;
			if (performance.now() > until) {
				const differs = [...new Set([...mine.keys(), ...theirs.keys()])].filter(id => !isDeepStrictEqual(mine.get(id), theirs.get(id)));
				throw new Error(`the packets lead to another tree: ${JSON.stringify(differs.map(id => [id, mine.get(id), theirs.get(id)]))}`);
			}
		}
		console.log(`       ${s.number} changes`);
	},
};

let wrong = 0;
for (const [name, run] of Object.entries(CASES)) {
	if (names.length > 0 && !names.includes(name)) continue;
	let s;
	try {
		s = await Own.begin();
		await run(s);
		console.log(`ok     ${name}`);
	} catch (e) {
		wrong++;
		console.log(`WRONG  ${name}: ${e.message}\n${(s?.said ?? "").replace(/^/gm, "         ")}`);
	} finally {
		s?.stop();
	}
}
process.exit(wrong > 0 ? 1 : 0);
