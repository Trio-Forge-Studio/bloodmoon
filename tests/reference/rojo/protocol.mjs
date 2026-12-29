// node tests/reference/rojo/protocol.mjs PROGRAM [NAME...]
// Holds `PROGRAM serve` to `rojo serve`: both serve a copy of the same project, are asked the same and
// have the same files changed, and every answer and every message is compared, with the ids and the
// session made alike. The cases are in `protocol-cases.mjs`; with NAMEs only those run.
// With `rojo` as the PROGRAM it prints what Rojo says instead.
// Messages are compared by step, all of a step together: how they are cut depends on time. A step with a
// third part says why ours differs from Rojo's; then only our messages and our tree are held to each other.
// So does `better` of what is asked, and then nothing is compared.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isDeepStrictEqual, inspect } from "node:util";
import { CASES } from "./protocol-cases.mjs";
import { decode, encode } from "./msgpack.mjs";
import { Served, sleep } from "./served.mjs";

const here = import.meta.dirname;
const [program, ...names] = process.argv.slice(2);
if (!program) throw new Error("usage: node tests/reference/rojo/protocol.mjs PROGRAM|rojo [NAME...]");
const ROJO = `${here}/bin/rojo`;
const ZERO = "0".repeat(32);
/** How long after the last message a step is over, and how long it may take to give the first. */
const QUIET = 350;
const PATIENCE = 1500;

function write(home, files) {
	for (const [name, text] of Object.entries(files)) {
		const to = path.join(home, name);
		fs.mkdirSync(path.dirname(to), { recursive: true });
		fs.writeFileSync(to, typeof text === "string" || Buffer.isBuffer(text) ? text : JSON.stringify(text));
	}
}

/** A copy of a project that is served, and what a plugin would know of it. */
class Known extends Served {
	static async startOn(of, files, args = []) {
		const home = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-serve-"));
		write(home, files);
		try {
			const s = await Known.start(of, ["serve", home, "--port", "PORT", ...args]);
			return Object.assign(s, { home, heard: [] });
		} catch (e) {
			fs.rmSync(home, { recursive: true, force: true });
			throw e;
		}
	}

	stop() {
		super.stop();
		if (this.home) fs.rmSync(this.home, { recursive: true, force: true });
	}

	write(files) {
		write(this.home, files);
	}

	/** What the server has now, and a name for each id: the names from the root, and which of those alike. */
	async read() {
		const { instances, messageCursor } = decode((await this.ask("GET", `/api/read/${this.info.rootInstanceId}`)).body);
		this.names = { ...this.names, [ZERO]: "nil" };
		const walk = (id, name) => {
			this.names[id] = name;
			const seen = {};
			const said = c => JSON.stringify([instances[c].Name, instances[c].ClassName, this.shown(instances[c].Properties, true)]);
			for (const c of [...instances[id].Children].sort((x, y) => (said(x) < said(y) ? -1 : 1))) {
				const n = (seen[instances[c].Name] = (seen[instances[c].Name] ?? 0) + 1);
				walk(c, `${name}.${instances[c].Name}${n > 1 ? `#${n}` : ""}`);
			}
		};
		walk(this.info.rootInstanceId, instances[this.info.rootInstanceId].Name);
		return { instances, messageCursor };
	}

	/** `v` with the ids, the session and the port of this run made alike, and maps in order. */
	shown(v, isUnnamed = false) {
		if (Buffer.isBuffer(v)) return `${v.length} bytes`;
		if (typeof v === "string") {
			if (v === this.info?.sessionId) return "SESSION";
			// How a body is wrong is said in our own words.
			if (v.startsWith("Invalid body: ")) return "Invalid body";
			if (/^[0-9a-f]{32}$/.test(v)) return isUnnamed ? "ID" : (this.names?.[v] ?? v);
			return v.replaceAll(String(this.port), "PORT").replaceAll(this.home, "HOME");
		}
		if (Array.isArray(v)) return v.map(x => this.shown(x, isUnnamed));
		if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [this.shown(k, isUnnamed), this.shown(x, isUnnamed)]).sort(([x], [y]) => (x < y ? -1 : 1)));
		return v;
	}

	tree(instances) {
		const all = this.shown(instances);
		for (const x of Object.values(all)) x.Children.sort();
		return all;
	}

	/** Changes files, and answers what came of it on the socket and in the tree. */
	async step(change) {
		this.heard.length = 0;
		await change(this);
		for (let waited = 0; waited < PATIENCE && this.heard.length === 0; waited += 25) await sleep(25);
		for (let n = -1; n !== this.heard.length; await sleep(QUIET)) n = this.heard.length;
		const before = structuredClone(this.known);
		for (const packet of this.heard) {
			if (packet.packetType !== "messages") throw new Error(`a packet ${packet.packetType}`);
			for (const m of packet.body.messages) this.apply(m);
			this.cursor = packet.body.messageCursor;
		}
		const now = await this.read();
		const wrong = [];
		if (now.messageCursor !== this.cursor) wrong.push(`cursor ${now.messageCursor} after messages up to ${this.cursor}`);
		if (!isDeepStrictEqual(this.tree(now.instances), this.tree(this.known))) wrong.push("the messages do not lead to the tree that is read");
		this.known = now.instances;
		return { heard: this.told(before, now.instances), tree: this.tree(now.instances), wrong };
	}

	/** Does to `known` what a message says. */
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
			if (!x) continue;
			x.Name = u.changedName ?? x.Name;
			x.ClassName = u.changedClassName ?? x.ClassName;
			x.Metadata = u.changedMetadata ?? x.Metadata;
			for (const [name, v] of Object.entries(u.changedProperties)) {
				if (v === null) delete x.Properties[name];
				else x.Properties[name] = v;
			}
		}
	}

	/** All messages of a step as one: the topmost that went and came, and what was updated. */
	told(before, now) {
		const gone = new Set();
		const added = [];
		const updated = {};
		for (const m of this.heard.flatMap(p => p.body.messages)) {
			for (const id of m.removed) if (before[id]) gone.add(id);
			for (const x of Object.values(m.added)) if (now[x.Id] && !m.added[x.Parent]) added.push(this.names[x.Id]);
			for (const { id, ...u } of m.updated) {
				const all = (updated[this.names[id] ?? id] ??= {});
				// Rojo also tells of metadata that it does not show.
				if (isDeepStrictEqual(u.changedMetadata, before[id]?.Metadata)) u.changedMetadata = null;
				for (const [k, v] of Object.entries(u)) if (v !== null) all[k] = this.shown(v);
				const known = (updated[this.names[id] ?? id] ??= {});
				Object.assign(known, all, { changedProperties: { ...known.changedProperties, ...all.changedProperties } });
				if (Object.keys(known).length === 1 && Object.keys(known.changedProperties).length === 0) delete updated[this.names[id] ?? id];
			}
		}
		const isBelow = id => id && (gone.has(id) || isBelow(before[id]?.Parent));
		const removed = [...gone].filter(id => !isBelow(before[id].Parent)).map(id => this.names[id]);
		return { removed: removed.sort(), added: added.sort(), updated: Object.fromEntries(Object.entries(updated).sort(([x], [y]) => (x < y ? -1 : 1))) };
	}
}

const isShow = program === "rojo";
let differing = 0;
const print = v => inspect(v, { depth: 20, breakLength: 150, maxStringLength: 300 });

/** Where two things differ, as `path: rojo -> ours`. */
function differences(x, y, at = "") {
	if (isDeepStrictEqual(x, y)) return [];
	const isTree = v => v && typeof v === "object";
	if (!isTree(x) || !isTree(y) || Array.isArray(x) !== Array.isArray(y)) return [`${at}: ${print(x)} -> ${print(y)}`];
	return [...new Set([...Object.keys(x), ...Object.keys(y)])].flatMap(k => differences(x[k], y[k], `${at}/${k}`));
}

function compare(what, all) {
	if (isShow) return console.log(`-- ${what}\n${print(all[0])}`);
	const found = differences(all[0], all[1]);
	if (found.length === 0) return;
	differing++;
	console.log(`-- ${what}: differs\n   ${found.slice(0, 12).join("\n   ")}${found.length > 12 ? `\n   and ${found.length - 12} more` : ""}`);
}

const both = async (all, f) => Promise.all(all.map(f));
/** What a server says of itself. Rojo gives the places in another order each time. */
const about = (s, info) => {
	const all = s.shown(info);
	for (const name of ["expectedPlaceIds", "unexpectedPlaceIds"]) all[name]?.sort((x, y) => x - y);
	return all;
};

/** A model as XML, by Rojo itself: how it was packed does not matter, nor which numbers its instances have. */
function xmlOf(model) {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-model-"));
	try {
		fs.writeFileSync(`${dir}/m.rbxm`, model);
		fs.writeFileSync(`${dir}/default.project.json`, JSON.stringify({ name: "m", tree: { $path: "m.rbxm" } }));
		execFileSync(ROJO, ["build", dir, "-o", `${dir}/m.rbxmx`], { stdio: "pipe" });
		const seen = [];
		const number = id => (seen.includes(id) ? seen : (seen.push(id), seen)).indexOf(id);
		return fs.readFileSync(`${dir}/m.rbxmx`, "utf8").replace(/referent="(.*?)"|(<Ref [^>]*>)(.*?)(?=<\/Ref>)/g, (_, a, tag, b) => (tag ? `${tag}${number(b)}` : `referent="${number(a)}"`));
	} finally {
		fs.rmSync(dir, { recursive: true, force: true });
	}
}

/** What of an answer is compared. */
const answer = (s, a) => {
	if (a.status === 0) return "nothing";
	const type = a.headers["content-type"];
	const isPage = type?.startsWith("text/html");
	const said = isPage ? "a page" : a.body.length === 0 ? "" : type === "application/msgpack" ? decode(a.body) : a.body.toString("latin1");
	if (said.modelContents) said.modelContents = xmlOf(said.modelContents).replace(/[0-9a-f]{32}/g, id => s.names[id] ?? id);
	const body = s.shown(said);
	body.patch?.updated.sort((x, y) => (x.id < y.id ? -1 : 1));
	return { status: a.status, type, body, upgrade: a.headers["sec-websocket-accept"] };
};

for (const c of CASES) {
	if (names.length > 0 && !names.includes(c.name)) continue;
	console.log(`== ${c.name}`);
	const all = [];
	try {
		for (const of of isShow ? [ROJO] : [ROJO, path.resolve(program)]) all.push(await Known.startOn(of, c.files, c.args));
		const first = await both(all, s => s.read());
		all.forEach((s, i) => ((s.known = first[i].instances), (s.cursor = first[i].messageCursor)));
		compare("about", all.map(s => about(s, s.info)));
		compare("tree", all.map((s, i) => s.tree(first[i].instances)));
		if (c.asks) for (const ask of c.asks) {
			const { method = "GET", at, body, headers, better } = typeof ask === "string" ? { at: ask } : ask;
			const got = await both(all, async s => {
				const id = name => Object.keys(s.names).find(k => s.names[k] === name) ?? name;
				const real = v => (typeof v === "string" ? (v === "SESSION" ? s.info.sessionId : v.replace(/<(.*?)>/g, (_, n) => id(n))) : Array.isArray(v) ? v.map(real) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [real(k), real(x)])) : v);
				return answer(s, await s.ask(method, real(at), { headers, body: body === undefined ? undefined : encode(real(body)) }));
			});
			if (better && !isShow) console.log(`-- ${method} ${at}: not compared, ${better}`);
			else compare(`${method} ${at} ${body ? JSON.stringify(body) : ""}${headers ? JSON.stringify(headers) : ""}`, got);
		}
		if (c.steps) await both(all, s => s.listen(0, packet => s.heard.push(decode(packet))));
		for (const [what, change, better] of c.steps ?? []) {
			const got = await both(all, s => s.step(change));
			for (const [i, g] of got.entries()) for (const w of g.wrong) console.log(`-- ${what}: ${i ? "ours" : "rojo"}: ${w}`), i && differing++;
			if (better && !isShow) console.log(`-- ${what}: not compared, ${better}`);
			else compare(what, got.map(({ heard, tree }) => (isShow ? heard : { heard, tree })));
		}
		if (c.steps) compare("about, after", await both(all, async s => about(s, decode((await s.ask("GET", "/api/rojo")).body))));
		if (isShow) console.log(all[0].said.replaceAll(all[0].home, "HOME"));
	} catch (e) {
		differing++;
		console.log(`-- ${e.message}`);
		if (!isShow && all[1]) console.log(all[1].said);
	} finally {
		for (const s of all) s.stop();
	}
}
if (!isShow) console.log(differing ? `${differing} differ` : "all the same");
process.exit(differing ? 1 : 0);
