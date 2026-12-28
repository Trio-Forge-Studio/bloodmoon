// A project that a program serves, and the connection a plugin would have to it.
import net from "node:net";
import { spawn } from "node:child_process";
import { decode } from "./msgpack.mjs";

export const sleep = ms => new Promise(done => setTimeout(done, ms));

export const freePort = () =>
	new Promise(done => {
		const s = net.createServer().listen(0, "127.0.0.1", () => {
			const { port } = s.address();
			s.close(() => done(port));
		});
	});

export class Served {
	/** Runs `of` with `args`, in which `PORT` is a free port, in the folder `cwd`, and waits until it answers. */
	static async start(of, args, cwd, port) {
		const s = new this();
		s.port = port ?? (await freePort());
		s.said = "";
		s.process = spawn(of, args.map(a => a.replace("PORT", s.port)), { cwd, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, NO_COLOR: "1" } });
		for (const out of [s.process.stdout, s.process.stderr]) out.on("data", d => (s.said += d));
		s.process.on("exit", () => (s.isOver = true));
		for (const until = performance.now() + 60000; !s.isOver && performance.now() < until; ) {
			try {
				s.info = decode((await s.ask("GET", "/api/rojo")).body);
				return s;
			} catch {
				await sleep(25);
			}
		}
		s.stop();
		throw new Error(`${of} does not serve: ${s.said}`);
	}

	stop() {
		this.socket?.close();
		this.process.kill();
	}

	/** One request, written by hand: `fetch` would not let `Host` be another. */
	ask(method, at, { body, headers = {} } = {}) {
		const all = { Host: `localhost:${this.port}`, Connection: "close", ...headers };
		if (body !== undefined) all["Content-Length"] = body.length;
		const head = Object.entries(all).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${String(v).replaceAll("PORT", this.port)}\r\n`);
		return this.raw(Buffer.concat([Buffer.from(`${method} ${at} HTTP/1.1\r\n${head.join("")}\r\n`), body ?? Buffer.alloc(0)]));
	}

	raw(bytes, wait = 5000, address = "127.0.0.1") {
		return new Promise((done, fail) => {
			const s = net.connect(this.port, address);
			const got = [];
			const finish = () => {
				clearTimeout(late);
				s.destroy();
				const all = Buffer.concat(got);
				const end = all.indexOf("\r\n\r\n");
				if (end < 0) return done({ status: 0 });
				const [first, ...lines] = all.toString("latin1", 0, end).split("\r\n");
				const headers = Object.fromEntries(lines.map(l => [l.slice(0, l.indexOf(":")).toLowerCase(), l.slice(l.indexOf(":") + 1).trim()]));
				done({ status: Number(first.split(" ")[1]), headers, body: all.subarray(end + 4) });
			};
			const late = setTimeout(finish, wait);
			s.on("data", d => {
				got.push(d);
				// The socket of an upgrade stays open.
				if (d.includes(" 101 ")) setTimeout(finish, 200);
			});
			s.on("end", finish);
			s.on("error", e => (got.length ? finish() : (clearTimeout(late), fail(e))));
			s.write(bytes);
		});
	}

	/** Hears every message after `cursor`: `take` gets each packet as it comes, still MessagePack. */
	listen(cursor, take) {
		this.socket = new WebSocket(`ws://localhost:${this.port}/api/socket/${cursor}`);
		this.socket.binaryType = "arraybuffer";
		this.socket.onmessage = e => take(Buffer.from(e.data));
		return new Promise((done, fail) => ((this.socket.onopen = done), (this.socket.onerror = () => fail(new Error("no socket")))));
	}
}
