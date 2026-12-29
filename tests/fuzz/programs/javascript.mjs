// Runs a program of `print.mjs` as JavaScript, the judge: TypeScript takes its types off, and what `bloodmoon` gives the program is
// here, on real generators. A failure is a `return` of the generator that waits for it: it runs each `finally` and no `catch`.
// What the program says is a list of lines, which `run.luau` writes the same way for the Luau.
import path from "node:path";
import { createRequire } from "node:module";

const ts = createRequire(path.join(import.meta.dirname, "../../reference/roblox-ts/package.json"))("typescript");

export function toJavaScript(code) {
	const text = code.replace(/^import .*$/m, "");
	return ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
}

class Failed { constructor(e) { this.e = e; } }
const STOPPED = { stopped: true };
class Program {
	constructor(op, a, b) { this.op = op; this.a = a; this.b = b; }
	// What `yield*` asks. It needs a `throw` of its own: without one, JavaScript turns every thrown error into a TypeError.
	[Symbol.iterator]() {
		let asked = false;
		return { next: v => asked ? { done: true, value: v } : (asked = true, { done: false, value: this }), throw: e => { throw e; } };
	}
}
const TaggedError = tag => class extends Program {
	constructor(fields) {
		super("err");
		Object.assign(this, fields);
		this._tag = tag;
	}
};

export function runJavaScript(js, fuel) {
	const log = [], kept = [], laters = [], queue = [];
	let now = 0, order = 0, runs = 0, values;
	class Handle {
		stop() {
			if (this.done || this.stopping) return;
			this.stopping = true;
			// One that runs is told at its next wait, and one whose call of Roblox is out when that answers.
			if (this.wait?.op !== "sleep" || !queue.includes(this.wait)) return;
			queue.splice(queue.indexOf(this.wait), 1);
			this.told = true;
			go(this, "failed", new Failed(STOPPED));
		}
	}
	const show = v => {
		if (v === undefined) return "undefined";
		if (typeof v !== "object" && typeof v !== "function") return typeof v === "string" ? `"${v}"` : String(v);
		if (v === STOPPED) return "stopped";
		if (v instanceof Program) return v._tag ? `${v._tag}{${show(v.n)}}` : "program";
		if (v instanceof Handle) return "handle";
		if (v instanceof Error) return "JS " + v.message;
		if (Array.isArray(v)) return `[${v.map(show).join(",")}]`;
		return v.constructor.name === "Bug" ? `Bug{${show(v.bug)}}` : `{${show(v.a)},${show(v.b)}}`;
	};

	/** goes on with a run: `kind` is what the thing at the top of its stack gets */
	function go(h, kind, v) {
		start: while (true) {
			const top = h.stack.at(-1);
			if (!top) break;
			let ask;
			if (top.next) {
				let r;
				try {
					r = kind === "ok" ? top.next(v) : kind === "failed" ? top.return(v) : top.throw(v);
				} catch (bug) {
					h.stack.pop(); kind = "bug"; v = bug;
					continue;
				}
				if (r.done) {
					h.stack.pop();
					kind = r.value instanceof Failed ? "failed" : "ok"; v = r.value;
					continue;
				}
				ask = r.value;
			} else {
				h.stack.pop();
				if (kind === "bug" || kind === "failed" && v.e === STOPPED) continue;
				if (kind === "failed" && top.op === "orDie") { kind = "bug"; v = v.e; }
				else if (kind === "failed" && top.op === "catchTags") {
					const handler = top.b[v.e._tag];
					if (handler) try { ask = handler(v.e); } catch (bug) { kind = "bug"; v = bug; }
				}
				if (!ask) continue;
			}
			while (true) {
				const p = ask;
				switch (p.op) {
					case "gen":
						// Its defaults run here, and can throw.
						try { h.stack.push(p.a(...p.b)); } catch (bug) { kind = "bug"; v = bug; continue start; }
						kind = "ok"; v = undefined; continue start;
					case "succeed": kind = "ok"; v = p.a; continue start;
					case "fail": kind = "failed"; v = new Failed(p.a); continue start;
					case "err": kind = "failed"; v = new Failed(p); continue start;
					case "die": kind = "bug"; v = p.a; continue start;
					case "sleep": case "ask":
						if (h.stopping && !h.told) { h.told = true; kind = "failed"; v = new Failed(STOPPED); continue start; }
						queue.push(h.wait = { at: now + p.a, order: order++, h, op: p.op, v: p.b });
						return;
					default: h.stack.push(p); ask = p.a;
				}
			}
		}
		h.done = true;
		log.push(`run ${h.id} ${kind} ${show(kind === "failed" ? v.e : v)}`);
	}
	const run = p => {
		const h = Object.assign(new Handle(), { id: ++runs, stack: [] });
		h.stack.push((function* () { return yield* p; })());
		go(h, "ok");
		return h;
	};
	const drain = () => {
		while (queue.length) {
			queue.sort((a, b) => a.at - b.at || a.order - b.order);
			const w = queue.shift();
			now = w.at;
			log.push("@" + now);
			if (w.op === "ask" && w.h.stopping && !w.h.told) { w.h.told = true; go(w.h, "failed", new Failed(STOPPED)); }
			else go(w.h, "ok", w.v);
		}
	};
	const make = op => (a, b) => new Program(op, a, b);
	const tick = () => fuel > 0 && (fuel--, true);
	const given = {
		Effect: {
			gen: body => new Program("gen", body, []), fn: body => (...args) => new Program("gen", body, args), run,
			succeed: make("succeed"), fail: make("fail"), die: make("die"), wait: make("sleep"), waiting: f => new Program("ask", ...f()),
			orDie: make("orDie"), catchTags: make("catchTags"),
		},
		TaggedError,
		t: (id, v) => { log.push(`${id}:${show(v)}`); return v; },
		fuel: tick,
		kept: f => { kept.push(f); },
		again: i => kept.length && tick() ? kept[i % kept.length]() : 0,
		later: p => { laters.push(p); },
		ask: (s, v) => [s, v],
		maybe: v => v,
		done: f => { values = f; },
		N0: 0, N1: 1, N2: 2, N3: 3, N4: 4, N5: 5, N6: 6, N7: 7, B0: false, B1: true, S0: "", S1: "x", S2: "yy", U: undefined,
	};
	try {
		new Function(...Object.keys(given), `"use strict";\n${js}`)(...Object.values(given));
		drain();
		// Every closure that was kept, once more: it must still have its own variables. So must every program that was put aside.
		fuel = 40;
		for (const f of kept.slice(0, 40)) {
			try { log.push(`kept ${show(f())}`); } catch (bug) { log.push(`kept bug ${show(bug)}`); }
		}
		for (const p of laters.slice(0, 40)) run(p);
		drain();
		log.push("end " + values().map(show).join(" "));
	} catch (error) {
		log.push("FAULT " + error.stack);
	}
	return log.join("\n");
}
