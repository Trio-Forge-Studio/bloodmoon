// The script's side of witness.luau: questions go out as answers to its requests, and answers come in with the next one.
import http from "node:http";
import crypto from "node:crypto";

/** How long the plugin's request is left open when there is nothing to ask. */
const HELD = 10000;

export class Witness {
	token = crypto.randomUUID();
	queue = [];
	open = new Map();
	count = 0;
	/** When it was last heard of. */
	heard = 0;

	async start() {
		this.server = http.createServer((q, reply) => {
			if (q.method !== "POST" || q.url !== `/${this.token}`) return reply.writeHead(404).end();
			let body = "";
			q.setEncoding("utf8");
			q.on("data", d => (body += d));
			q.on("end", () => this.take(JSON.parse(body), reply));
		});
		await new Promise(done => this.server.listen(0, "127.0.0.1", done));
		this.port = this.server.address().port;
	}

	take(said, reply) {
		this.heard = Date.now();
		// JSON of an empty table is a list.
		if (said.id) {
			this.open.get(said.id)?.(said);
			this.open.delete(said.id);
		}
		this.give = q => {
			clearTimeout(this.idle);
			this.give = undefined;
			reply.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(q));
		};
		reply.on("close", () => (this.give = reply.writableFinished ? this.give : undefined));
		if (this.queue.length > 0) this.give(this.queue.shift());
		else this.idle = setTimeout(() => this.give?.({}), HELD);
	}

	/** Whether it has been heard of lately. While it looks for something it is silent. */
	isThere() {
		return Date.now() - this.heard < 3 * HELD;
	}

	/** Asks, and answers what it says. Fails when that is an error, or nothing for `limit` milliseconds. */
	ask(ask, more = {}, limit = 30000) {
		const id = ++this.count;
		const q = { id, ask, ...more };
		return new Promise((done, fail) => {
			const late = setTimeout(() => {
				this.open.delete(id);
				this.queue = this.queue.filter(x => x !== q);
				fail(new Error(`Studio does not answer (${ask})`));
			}, limit);
			this.open.set(id, said => {
				clearTimeout(late);
				said.ok ? done(said.answer) : fail(new Error(`${ask}: ${said.answer}`));
			});
			this.give ? this.give(q) : this.queue.push(q);
		});
	}

	/** Waits until the property `what` at `way` is what `test` says: `{ is }`, `{ has }` or `{ gone: true }`. Answers when that was. */
	async until(way, what, test, limit = 20000) {
		const { isSo, at, value } = await this.ask("await", { way, what, ...test, limit }, limit + 15000);
		if (!isSo) throw new Error(`${way.join(".")}.${what} is ${JSON.stringify(value ?? "nothing there")}, not ${JSON.stringify(test)}`);
		return at;
	}

	stop() {
		clearTimeout(this.idle);
		this.server?.closeAllConnections();
		this.server?.close();
	}
}

/** As `sum_of` in witness.luau. */
export function sumOf(bytes) {
	let a = 1;
	let b = 0;
	for (let i = 0; i < bytes.length; i++) {
		a += bytes[i];
		b += a;
		if (i % 4096 === 4095) {
			a %= 65521;
			b %= 65521;
		}
	}
	return `${bytes.length}:${a % 65521}:${b % 65521}`;
}
