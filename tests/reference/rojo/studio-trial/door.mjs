// Stands between our plugin and the program, on the port that the plugin asks first. It hears what both say, and can break the
// connection while both run.
import http from "node:http";
import net from "node:net";
import { pathOf } from "./witness.mjs";

/** The packet of docs/studio.md: its JSON, and the bytes after that. */
export function readPacket(bytes) {
	const length = bytes.readUInt32LE(0);
	return { ...JSON.parse(bytes.toString("utf8", 4, 4 + length)), bytes: bytes.subarray(4 + length) };
}

/** Takes WebSocket messages out of a stream of bytes: `{ isText, data }`. */
class Frames {
	rest = Buffer.alloc(0);
	parts = [];

	*take(more) {
		this.rest = Buffer.concat([this.rest, more]);
		for (;;) {
			const b = this.rest;
			if (b.length < 2) return;
			let length = b[1] & 127;
			let at = 2;
			if (length === 126) [length, at] = b.length < 4 ? [Infinity, 4] : [b.readUInt16BE(2), 4];
			else if (length === 127) [length, at] = b.length < 10 ? [Infinity, 10] : [Number(b.readBigUInt64BE(2)), 10];
			const mask = b[1] & 128 ? b.subarray(at, at + 4) : undefined;
			if (mask) at += 4;
			if (b.length < at + length) return;
			const data = Buffer.from(b.subarray(at, at + length));
			if (mask) for (let i = 0; i < data.length; i++) data[i] ^= mask[i & 3];
			this.rest = b.subarray(at + length);
			const kind = b[0] & 15;
			// Pings and the like may stand between the parts of a message.
			if (kind > 2) continue;
			if (kind > 0) {
				this.parts = [];
				this.isText = kind === 1;
			}
			this.parts.push(data);
			if (b[0] & 128) yield { isText: this.isText, data: Buffer.concat(this.parts) };
		}
	}
}

export class Door {
	/** What the program sent as changes: `{ at, size, number, build, nodes, removed }`. */
	packets = [];
	/** What the plugin said: `{ at, applied, ms, failed }`. */
	applied = [];
	/** The requests: `{ at, url }`. */
	asked = [];
	/** What could not be read of either. */
	wrong = [];
	sockets = new Set();

	constructor(port, to) {
		this.port = port;
		this.to = to;
	}

	async open() {
		this.server = http.createServer((q, reply) => this.pass(q, reply));
		this.server.on("connection", s => {
			this.sockets.add(s);
			s.on("close", () => this.sockets.delete(s));
		});
		this.server.on("upgrade", (q, socket, head) => this.join(q, socket, head));
		await new Promise((done, fail) => this.server.on("error", fail).listen(this.port, "127.0.0.1", done));
	}

	/** Breaks every connection, and lets nobody in until it is opened again. */
	async shut() {
		if (!this.server) return;
		const closed = new Promise(done => this.server.close(done));
		for (const s of this.sockets) s.destroy();
		this.server = undefined;
		await closed;
	}

	/** The program refuses who names another port than its own. */
	heads(q) {
		const all = { ...q.headers, host: `localhost:${this.to}` };
		delete all["sec-websocket-extensions"];
		return all;
	}

	pass(q, reply) {
		q.url = pathOf(q.url);
		this.asked.push({ at: Date.now(), url: q.url });
		const on = http.request({ host: "127.0.0.1", port: this.to, path: q.url, method: q.method, headers: this.heads(q) }, r => {
			reply.writeHead(r.statusCode, r.headers);
			r.pipe(reply);
		});
		// As when nobody listens.
		on.on("error", () => q.socket.destroy());
		q.pipe(on);
	}

	join(q, socket, head) {
		q.url = pathOf(q.url);
		this.asked.push({ at: Date.now(), url: q.url });
		const to = net.connect(this.to, "127.0.0.1");
		this.sockets.add(to);
		const end = () => {
			this.sockets.delete(to);
			to.destroy();
			socket.destroy();
		};
		for (const s of [to, socket]) s.on("error", end).on("close", end);
		const lines = Object.entries(this.heads(q)).map(([k, v]) => `${k}: ${v}\r\n`);
		to.write(`${q.method} ${q.url} HTTP/1.1\r\n${lines.join("")}\r\n`);
		const [theirs, ours] = [new Frames(), new Frames()];
		const hear = d => {
			for (const m of theirs.take(d)) this.hear(m.data);
		};
		hear(head);
		to.write(head);
		socket.on("data", d => {
			to.write(d);
			hear(d);
		});
		let start = Buffer.alloc(0);
		let isOpen = false;
		to.on("data", d => {
			const at = Date.now();
			socket.write(d);
			if (!isOpen) {
				start = Buffer.concat([start, d]);
				const cut = start.indexOf("\r\n\r\n");
				if (cut < 0) return;
				isOpen = true;
				d = start.subarray(cut + 4);
			}
			for (const m of ours.take(d)) if (!m.isText) this.see(m.data, at);
		});
	}

	hear(message) {
		try {
			const said = JSON.parse(message.toString("utf8"));
			if (said.applied !== undefined) {
				// JSON of an empty table is an object in Lune.
				this.applied.push({ at: Date.now(), ...said, failed: Object.values(said.failed ?? {}) });
			}
		} catch (e) {
			this.wrong.push(`the plugin said ${message.toString("utf8", 0, 200)}: ${e.message}`);
		}
	}

	see(message, at) {
		try {
			const { number, build, nodes = [], removed = [] } = readPacket(message);
			this.packets.push({ at, size: message.length, number, build, nodes: nodes.length, removed: removed.length });
		} catch (e) {
			this.wrong.push(`a packet of ${message.length} bytes: ${e.message}`);
		}
	}
}
