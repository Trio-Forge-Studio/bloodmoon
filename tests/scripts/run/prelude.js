// What `../run.mjs` runs before a fixture, in the fixture's own realm: Roblox's globals and
// methods as JavaScript, and `print` writing values the way `lune.luau` does.
//
// Nothing here may make the two sides equal: no text loses a part of it, and no error its words. Where JavaScript and
// Luau write the same value in two ways, such as `undefined` and `nil`, `show` has one way for it, for values only.
(() => {
	let roblox;
	const show = (v, open = []) => {
		if (roblox && v?.$type) return roblox.show(v);
		if (v === undefined || v === null) return "nil";
		if (typeof v === "number") {
			if (Number.isNaN(v)) return "nan";
			if (!Number.isFinite(v)) return v > 0 ? "inf" : "-inf";
			if (Object.is(v, -0)) return "-0";
			if (Number.isInteger(v) && Math.abs(v) < 2 ** 53) return String(v);
			return v.toExponential(16).replace(/e([+-])(\d)$/, "e$10$2");
		}
		if (typeof v === "string") return JSON.stringify(v);
		if (v instanceof Promise) return "promise";
		if (v === Promise) return "class";
		if (typeof v !== "object" && typeof v !== "function") return String(v);
		// In Luau a generator is a table with a `next`.
		if (Object.prototype.toString.call(v) === "[object Generator]") return `{"next": function}`;
		if (open.includes(v)) return "(again)";
		const inside = [...open, v];
		const fieldsOf = entries => {
			const fields = entries.filter(([, x]) => x !== undefined).map(([k, x]) => `${show(k, inside)}: ${show(x, inside)}`);
			// A table of Luau has no field with `nil`. Those of JavaScript stand between two marks, and `run.mjs` tells of them.
			const absent = entries.filter(([, x]) => x === undefined).map(([k]) => `${show(k, inside)}: nil`);
			return `{${fields.sort().join(", ")}${absent.length > 0 ? `\uE000 and ${absent.sort().join(", ")}\uE001` : ""}}`;
		};
		// A class is a function here and a table in Luau, where nothing tells its static methods from the others.
		if (typeof v === "function") {
			const isClass = x => typeof x === "function" && /^class\b/.test(Function.prototype.toString.call(x));
			const held = Object.entries(v).filter(([, x]) => !isClass(v) || typeof x !== "function" || isClass(x));
			return (isClass(v) ? "class" : "function") + (held.length > 0 ? fieldsOf(held) : "");
		}
		let entries;
		if (Array.isArray(v)) entries = v.map((x, i) => [i + 1, x]);
		else if (v instanceof Map) entries = [...v];
		else if (v instanceof Set) entries = [...v].map(x => [x, true]);
		else entries = Object.entries(v).map(([k, x]) => [String(Number(k)) === k ? Number(k) : k, x]);
		return fieldsOf(entries);
	};
	const print = (...args) => __print(args.map(v => show(v)).join(" "));

	// An error of the language itself has its kind before it, as `TypeError: "…"`, which nothing in Luau says.
	const said = e => (e instanceof Error ? `${e.name}: ${show(e.message)}` : show(e));

	const later = [];
	const make = (v, name) => {
		if (v === null || typeof v !== "object") return v ?? undefined;
		if (v.$nil) return undefined;
		const ofRoblox = roblox?.make(v, x => make(x, name));
		if (ofRoblox !== undefined) return ofRoblox;
		if (v.$iter || v.$gen) {
			const values = make(v.$iter ?? v.$gen, name);
			// What TypeScript writes for `export const [a, ...b]` takes places and a slice.
			if (v.$iter) return values;
			return { [Symbol.iterator]: () => values[Symbol.iterator]() };
		}
		if ("$promise" in v) return Promise.resolve(make(v.$promise, name));
		if (v.$later) return f => void later.push(f);
		if (v.$throws) return () => fail(v.$throws);
		if (v.$method) return make({ $fn: v.$method }, name);
		if (v.$class) {
			const called = v.$fn && make({ $fn: v.$fn }, name);
			let made = 0;
			const Made = class {
				constructor(...args) {
					__print(`new ${name}(${args.map(x => show(x)).join(", ")})`);
					const answer = v.$class.length > 0 ? make(v.$class[made++ % v.$class.length], name) : {};
					if (Array.isArray(answer)) return answer;
					Object.assign(this, answer);
				}
			};
			Object.assign(Made, v.with && make(v.with, name));
			// One that can be called as well, which no class of JavaScript's own can.
			return v.$fn ? new Proxy(Made, { apply: (_, self, args) => called(...args) }) : Made;
		}
		if (v.$fn) {
			let calls = 0;
			const answer = (...args) => {
				// TypeScript itself writes `null` where an element has no attributes. No program of ours has one.
				if (args.at(-1) === null) args.pop();
				__print(`${name}(${args.map(x => show(x)).join(", ")})`);
				return v.$fn.length > 0 ? make(v.$fn[calls++ % v.$fn.length], name) : undefined;
			};
			return Object.assign(answer, v.with && make(v.with, name));
		}
		if (v.$keys) return Object.fromEntries(v.$keys.map(([k, x]) => [k, make(x, `${name}.${k}`)]));
		if (v.$map) return new Map(v.$map.map(([k, x]) => [make(k, name), make(x, name)]));
		if (v.$several) return make(v.$several, name);
		if (v.$set) return new Set(v.$set.map(x => make(x, name)));
		if (Array.isArray(v)) return v.map(x => make(x, name));
		return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, make(x, `${name}.${k}`)]));
	};

	const typeOf = v => {
		if (v === undefined || v === null) return "nil";
		return v.$type ?? (typeof v === "object" ? "table" : typeof v);
	};
	const fail = message => {
		throw message;
	};
	// Luau puts the place before a text or a number, unless it is told not to. `lune.luau` writes it so.
	const error = (message, level = 1) => fail(level > 0 && (typeof message === "string" || typeof message === "number") ? `(place) ${message}` : message);
	// The members of a table, as `pairs` and `next` give them. Number keys of an object are text here.
	const members = v => {
		if (Array.isArray(v)) return v.map((x, i) => [i + 1, x]).filter(([, x]) => x !== undefined);
		if (v instanceof Map) return [...v];
		if (v instanceof Set) return [...v].map(x => [x, true]);
		return Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => [String(Number(k)) === k ? Number(k) : k, x]);
	};
	const math = {};
	for (const f of ["abs", "ceil", "cos", "exp", "floor", "max", "min", "pow", "sign", "sin", "sqrt", "tan"]) math[f] = Math[f];
	Object.assign(math, {
		pi: Math.PI,
		huge: Infinity,
		clamp: (n, lo, hi) => Math.min(Math.max(n, lo), hi),
		log: (x, base) => (base === undefined ? Math.log(x) : Math.log(x) / Math.log(base)),
		random: (a, b) => (a === undefined ? Math.random() : Math.floor(Math.random() * ((b ?? a) - (b === undefined ? 1 : a) + 1)) + (b === undefined ? 1 : a)),
		round: x => Math.sign(x) * Math.round(Math.abs(x)),
		// By one number, as Luau has it: with two steps the last digit differs.
		rad: x => x * (Math.PI / 180),
		deg: x => x / (Math.PI / 180),
	});
	/** A pattern of Lua's as one of JavaScript's; without `%b` and `%f`. */
	const pattern = (text, flags = "d") => {
		const CLASSES = { a: "A-Za-z", d: "0-9", l: "a-z", s: "\\s", u: "A-Z", w: "A-Za-z0-9", x: "A-Fa-f0-9", p: "!-\\/:-@\\[-`{-~" };
		let out = "";
		let inSet = false;
		for (let i = 0; i < text.length; i++) {
			const c = text[i];
			if (c === "%") {
				const next = text[++i];
				const set = CLASSES[next.toLowerCase()];
				if (!set) out += next.replace(/[^\w\s]/, "\\$&");
				else if (inSet) out += set;
				else out += `[${next === next.toLowerCase() ? "" : "^"}${set}]`;
			} else if (inSet) {
				inSet = c !== "]";
				out += c;
			} else if (c === "[") {
				inSet = true;
				out += c;
				if (text[i + 1] === "^") out += text[++i];
			} else if (c === "-") out += "*?";
			else if (c === ".") out += "[^]";
			else out += /[{}|\\/]/.test(c) ? `\\${c}` : c;
		}
		return new RegExp(out, flags);
	};
	const caught = found => (found.length > 1 ? found.slice(1) : [found[0]]);
	const string = {
		find: (text, what, from = 1, plain = false) => {
			const rest = text.slice(from - 1);
			if (plain) return rest.includes(what) ? [rest.indexOf(what) + from, rest.indexOf(what) + from - 1 + what.length] : [undefined];
			const found = pattern(what).exec(rest);
			return found ? [found.index + from, found.index + from - 1 + found[0].length, ...found.slice(1)] : [undefined];
		},
		match: (text, what, from = 1) => {
			const found = pattern(what).exec(text.slice(from - 1));
			return found ? caught(found) : [undefined];
		},
		gmatch: (text, what) => [...text.matchAll(pattern(what, "g"))].map(caught),
		gsub: (text, what, by, most = Infinity) => {
			let count = 0;
			const out = text.replace(pattern(what, "g"), (whole, ...found) => {
				if (count >= most) return whole;
				count++;
				const parts = found.slice(0, found.findIndex(x => typeof x === "number"));
				if (typeof by === "string") return by.replace(/%(.)/g, (_, n) => (n === "0" ? whole : /\d/.test(n) ? (parts[n - 1] ?? whole) : n));
				return (typeof by === "function" ? by(...(parts.length > 0 ? parts : [whole])) : by[parts[0] ?? whole]) || whole;
			});
			return [out, count];
		},
		format: (text, ...values) => text.format(...values),
		char: (...codes) => String.fromCharCode(...codes),
		byte: (text, from = 1, to = from) => [...text.slice(from - 1, to)].map(c => c.charCodeAt(0)),
	};
	Object.assign(globalThis, {
		print,
		warn: (...args) => __print(`warn: ${args.map(v => show(v)).join(" ")}`),
		error,
		assert: (v, message) => (v === undefined || v === null || v === false || v === 0 || v === "" || Number.isNaN(v) ? error(message ?? "assertion failed!") : v),
		typeOf,
		// By `type` for the names that Luau itself has, as the macro is written out: a value of Roblox is "userdata" too.
		typeIs: (v, name) => {
			const type = typeOf(v);
			if (name === "userdata") return !["nil", "number", "string", "boolean", "table", "function", "thread", "buffer", "Vector3"].includes(type);
			return type === (name === "vector" ? "Vector3" : name);
		},
		tostring: v => (typeof v === "string" ? v : typeOf(v) === "nil" ? "nil" : String(v)),
		tonumber: (v, base) => {
			const n = base === undefined ? (String(v).trim() === "" ? NaN : Number(v)) : parseInt(v, base);
			return Number.isNaN(n) ? undefined : n;
		},
		identity: v => v,
		ReadonlyMap: Map,
		ReadonlySet: Set,
		pcall: (f, ...args) => {
			try {
				return [true, f(...args)];
			} catch (e) {
				return [false, e];
			}
		},
		pairs: v => members(v).values(),
		*ipairs(v) {
			for (let i = 0; v[i] !== undefined; i++) yield [i + 1, v[i]];
		},
		next: (v, after) => {
			const all = members(v);
			return all[after === undefined ? 0 : all.findIndex(([k]) => k === after) + 1] ?? [];
		},
		xpcall: (f, failed, ...args) => {
			try {
				return [true, f(...args)];
			} catch (e) {
				return [false, failed(e)];
			}
		},
		select: (from, ...values) => (from === "#" ? values.length : values.slice(from - 1)),
		$tuple: (...values) => values,
		$range: function* (from, to, step = 1) {
			for (let i = from; step > 0 ? i <= to : i >= to; i += step) yield i;
		},
		math,
		string,
		utf8: { char: (...codes) => String.fromCodePoint(...codes) },
		bit32: { band: (...all) => all.reduce((a, b) => a & b) >>> 0, bor: (...all) => all.reduce((a, b) => a | b) >>> 0, bxor: (...all) => all.reduce((a, b) => a ^ b) >>> 0 },
		table: {
			sort: (list, before) => void list.sort(before),
			create: (n, v) => Array.from({ length: n }, () => v),
			freeze: value => Object.freeze(value),
			clone: list => (Array.isArray(list) ? [...list] : { ...list }),
			concat: (list, by = "") => list.join(by),
			clear: list => void list.clear(),
		},
		os: { clock: () => 0, time: () => 0 },
	});

	const methods = (on, all) => {
		for (const [name, value] of Object.entries(all)) Object.defineProperty(on, name, { value, writable: true, configurable: true });
	};
	const sortArray = Array.prototype.sort;
	// A function says whether the first comes before the second, by `true` or by a number below 0, as the types have it.
	const compared = before => before && ((a, b) => {
		const said = before(a, b);
		if (typeof said === "number") return said;
		return said ? -1 : before(b, a) ? 1 : 0;
	});
	methods(Array.prototype, {
		size() {
			return this.length;
		},
		isEmpty() {
			return this.length === 0;
		},
		insert(i, v) {
			this.splice(i, 0, v);
		},
		remove(i) {
			// `table.remove` leaves a list alone at a place that it does not have; `splice` counts -1 from the end.
			return i >= 0 && i < this.length ? this.splice(i, 1)[0] : undefined;
		},
		unorderedRemove(i) {
			const old = this[i];
			if (old === undefined) return undefined;
			const last = this.pop();
			if (i < this.length) this[i] = last;
			return old;
		},
		mapFiltered(f) {
			return this.map(f).filter(v => v !== undefined);
		},
		filterUndefined() {
			return this.filter(v => v !== undefined);
		},
		// Without a function it is JavaScript's own.
		sort(before) {
			return sortArray.call(this, compared(before));
		},
		toSorted(before) {
			return sortArray.call([...this], compared(before));
		},
		clear() {
			this.length = 0;
		},
		move(from, to, at, into = this) {
			this.slice(from, to + 1).forEach((v, i) => void (into[at + i] = v));
			return into;
		},
	});
	methods(String.prototype, {
		size() {
			return this.length;
		},
		find(...rest) {
			return string.find(String(this), ...rest);
		},
		match(...rest) {
			return string.match(String(this), ...rest);
		},
		gmatch(...rest) {
			return string.gmatch(String(this), ...rest);
		},
		gsub(...rest) {
			return string.gsub(String(this), ...rest);
		},
		byte(...rest) {
			return string.byte(String(this), ...rest);
		},
		lower() {
			return this.toLowerCase();
		},
		upper() {
			return this.toUpperCase();
		},
		rep(n, by = "") {
			return Array.from({ length: Math.max(n, 0) }, () => String(this)).join(by);
		},
		reverse() {
			return [...this].reverse().join("");
		},
		sub(i, j = -1) {
			const from = i < 0 ? Math.max(this.length + i, 0) : Math.max(i, 1) - 1;
			return this.slice(from, j < 0 ? this.length + j + 1 : j);
		},
		format(...args) {
			return this.replace(/%(\d*)(?:\.(\d+))?([dsf%])/g, (_, width, digits, kind) => {
				if (kind === "%") return "%";
				const v = args.shift();
				return (kind === "f" ? v.toFixed(digits ?? 6) : String(v)).padStart(Number(width || 0));
			});
		},
	});
	methods(Number.prototype, {
		idiv(by) {
			return Math.floor(this / by);
		},
	});
	// JavaScript's own ask their argument for `size` as a number, which is a method here.
	const members_of = Object.getOwnPropertyDescriptor(Set.prototype, "size").get;
	for (const name of ["union", "intersection", "difference", "symmetricDifference", "isSubsetOf", "isSupersetOf", "isDisjointFrom"]) {
		const own = Set.prototype[name];
		if (!own) continue;
		methods(Set.prototype, {
			[name](other) {
				return own.call(this, { size: members_of.call(other), has: v => other.has(v), keys: () => other.keys() });
			},
		});
	}
	for (const on of [Map.prototype, Set.prototype]) {
		const count = Object.getOwnPropertyDescriptor(on, "size").get;
		methods(on, {
			size() {
				return count.call(this);
			},
			isEmpty() {
				return count.call(this) === 0;
			},
		});
	}

	// What a call or an export of a promise says is what it gives.
	return async code => {
		const { given = {}, calls = [], exports: listed = true, whole, roblox: world } = JSON.parse(__run);
		if (world) {
			const { game = [], services = {}, arrives = [], server = true, client = true } = world;
			roblox = __roblox({ ...JSON.parse(__library), show, said, say: __print, fail, print, typeOf, isServer: server, isClient: client, arrives });
			Object.assign(globalThis, roblox.globals);
			for (const [name, v] of Object.entries(services)) roblox.setService(name, make(v, name));
			for (const [path, ...children] of game) for (const child of children) make(child, path).Parent = roblox.find(path);
		}
		for (const [name, v] of Object.entries(given)) globalThis[name] = make(v, name);
		const module = { exports: {} };
		try {
			const waits = code(module.exports, module);
			// A file with an `await` at its top.
			if (waits) await waits;
			const { exports } = module;
			for (const f of later) f();
			roblox?.catchUp();
			for (const [path, event, ...args] of world?.fires ?? []) roblox.fire(path, event, ...args.map(v => make(v, "given")));
			if (world?.seconds) roblox.pass(world.seconds);
			for (const [name, ...args] of calls) {
				try {
					const self = args[0]?.$this;
					const values = (self === undefined ? args : args.slice(1)).map(v => make(v, "given"));
					__print(`${name}: ${show(await exports[name].apply(make(self, "given"), values))}`);
				} catch (e) {
					__print(`${name} threw ${said(e)}`);
				}
			}
			if (!listed) return;
			if (whole) return __print(`export =: ${show(exports)}`);
			for (const name of Object.keys(exports).sort()) {
				if (exports[name] !== undefined) __print(`export ${name}: ${show(exports[name])}`);
			}
		} catch (e) {
			roblox?.catchUp();
			if (roblox?.isGivenUp(e)) return __print("waits for ever");
			__print(`error: ${said(e)}`);
		}
	};
})();
