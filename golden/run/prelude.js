// What `../run.mjs` runs before a fixture, in the fixture's own realm: Roblox's globals and
// methods as JavaScript, and `print` writing values the way `lune.luau` does.
(() => {
	const show = (v, open = []) => {
		if (v === undefined || v === null) return "nil";
		if (typeof v === "number") {
			if (Number.isNaN(v)) return "nan";
			if (!Number.isFinite(v)) return v > 0 ? "inf" : "-inf";
			if (Number.isInteger(v) && Math.abs(v) < 2 ** 53) return String(v);
			return v.toExponential(10).replace(/e([+-])(\d)$/, "e$10$2");
		}
		if (typeof v === "string") return JSON.stringify(v).replace(/\bundefined\b/g, "nil");
		if (v instanceof Promise) return "promise";
		if (v === Promise) return "class";
		// A class is a function here and a table in Luau.
		if (typeof v === "function") return /^class\b/.test(Function.prototype.toString.call(v)) ? "class" : "function";
		if (typeof v !== "object") return String(v);
		// In Luau a generator is a table with a `next`.
		if (Object.prototype.toString.call(v) === "[object Generator]") return `{"next": function}`;
		if (open.includes(v)) return "(again)";
		const inside = [...open, v];
		let entries;
		if (Array.isArray(v)) entries = v.map((x, i) => [i + 1, x]);
		else if (v instanceof Map) entries = [...v];
		else if (v instanceof Set) entries = [...v].map(x => [x, true]);
		// What an enum's numbers are called is behind its metatable in Luau.
		else entries = Object.entries(v).filter(([k, x]) => typeof x !== "string" || typeof v[x] !== "number" || String(v[x]) !== k).map(([k, x]) => [String(Number(k)) === k ? Number(k) : k, x]);
		const fields = entries.filter(([, x]) => x !== undefined).map(([k, x]) => `${show(k, inside)}: ${show(x, inside)}`);
		return `{${fields.sort().join(", ")}}`;
	};
	const print = (...args) => __print(args.map(v => (typeof v === "string" ? v.replace(/\bundefined\b/g, "nil") : show(v))).join(" "));

	const later = [];
	const make = (v, name) => {
		if (v === null || typeof v !== "object") return v ?? undefined;
		if (v.$nil) return undefined;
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
					print(`new ${name}(${args.map(x => show(x)).join(", ")})`);
					const answer = v.$class.length > 0 ? make(v.$class[made++ % v.$class.length], name) : {};
					if (Array.isArray(answer)) return answer;
					Object.assign(this, answer);
				}
			};
			Object.assign(Made, v.with && make(v.with, name));
			// One that can be called as well, which no class of JavaScript's own can.
			return v.$fn ? new Proxy(Made, { apply: (_, self, args) => called(...args) }) : Made;
		}		if (v.$fn) {
			let calls = 0;
			const answer = (...args) => {
				while (args.length > 0 && (args.at(-1) ?? undefined) === undefined) args.pop();
				print(`${name}(${args.map(x => show(x)).join(", ")})`);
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
		return typeof v === "object" ? "table" : typeof v;
	};
	const fail = message => {
		throw message;
	};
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
	});
	Object.assign(globalThis, {
		print,
		warn: print,
		error: fail,
		assert: (v, message) => (v === undefined || v === null || v === false || v === 0 || v === "" || Number.isNaN(v) ? fail(message ?? "assertion failed!") : v),
		typeOf,
		typeIs: (v, type) => typeOf(v) === type,
		tostring: v => (typeof v === "string" ? v : typeOf(v) === "nil" ? "nil" : String(v)),
		tonumber: (v, base) => {
			const n = base === undefined ? (String(v).trim() === "" ? NaN : Number(v)) : parseInt(v, base);
			return Number.isNaN(n) ? undefined : n;
		},
		identity: v => v,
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
		os: { clock: () => 0, time: () => 0 },
	});

	const methods = (on, all) => {
		for (const [name, value] of Object.entries(all)) Object.defineProperty(on, name, { value, writable: true, configurable: true });
	};
	const joinArray = Array.prototype.join;
	const sortArray = Array.prototype.sort;
	const splitString = String.prototype.split;
	methods(Array.prototype, {
		size() {
			return this.length;
		},
		isEmpty() {
			return this.length === 0;
		},
		join(by = ", ") {
			return joinArray.call(this, by);
		},
		insert(i, v) {
			this.splice(i, 0, v);
		},
		remove(i) {
			return this.splice(i, 1)[0];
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
		sort(before = (a, b) => a < b) {
			return sortArray.call(this, (a, b) => (before(a, b) ? -1 : before(b, a) ? 1 : 0));
		},
		clear() {
			this.length = 0;
		},
	});
	methods(String.prototype, {
		size() {
			return this.length;
		},
		find(text) {
			const at = this.indexOf(text);
			return at < 0 ? [undefined] : [at + 1, at + text.length];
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
		split(by = ",") {
			return splitString.call(this, by);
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
		const { given = {}, calls = [], differs = {}, exports: listed = true, whole } = JSON.parse(__run);
		for (const [name, v] of Object.entries(given)) globalThis[name] = make(v, name);
		const module = { exports: {} };
		try {
			const waits = code(module.exports, module);
			// A file with an `await` at its top.
			if (waits) await waits;
			const { exports } = module;
			for (const f of later) f();
			for (const [name, ...args] of calls) {
				try {
					const self = args[0]?.$this;
					const values = (self === undefined ? args : args.slice(1)).map(v => make(v, "given"));
					__print(`${name}: ${show(await exports[name].apply(make(self, "given"), values))}`);
				} catch (e) {
					__print(`${name} threw ${show(e?.message ?? e)}`);
				}
			}
			if (!listed) return;
			if (whole) return __print(`export =: ${show(exports)}`);
			for (const name of Object.keys(exports).sort()) {
				if (exports[name] !== undefined && !(name in differs)) __print(`export ${name}: ${show(exports[name])}`);
			}
		} catch (e) {
			const own = e instanceof TypeError;
			__print(own ? "error: a value of the wrong kind" : `error: ${e?.message ?? show(e)}`);
		}
	};
})();
