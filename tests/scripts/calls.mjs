// node tests/scripts/calls.mjs NAME...
// Writes calls into `run/NAME.json` for the exported functions of fixture NAME that no run enters, so
// that `run.mjs` shows what they do. TypeScript's checker says what each parameter takes, and up to
// three calls are made of that, with a value for each name that they need and the fixture only declares.
// Read what it wrote, and then what `node tests/scripts/run.mjs NAME` says of it: a value may fit the type and
// make no sense. What it could not make, it says; write that by hand.
// `--list` only counts, over all fixtures: the exported functions that no run enters, by fixture.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { neverEntered, read, run, ts } from "./run/javascript.mjs";

const here = path.join(import.meta.dirname, "../fixtures");
const oracle = path.join(here, "../reference/roblox-ts");
const sourceOf = name => [".ts", ".tsx"].map(end => path.join(here, name + end)).find(file => fs.existsSync(file));
const settingsFile = name => path.join(here, "run", `${name}.json`);
const settings = name => (fs.existsSync(settingsFile(name)) ? JSON.parse(fs.readFileSync(settingsFile(name), "utf8")) : [{}]);
process.on("unhandledRejection", () => {});

/** The exported functions of a fixture that none of `runs` enters, what the runs print, and which functions broke. */
async function idle(name, runs) {
	const fixture = read(sourceOf(name));
	const lines = [];
	const broke = [];
	let exports;
	for (const one of runs) {
		const done = await run(fixture, one);
		exports = done.exports;
		lines.push(...done.lines);
		broke.push(...done.broke);
	}
	return { never: neverEntered(fixture, exports), lines, broke };
}

/** `value` as JSON, with what fits in a line on one. */
function laid(value, tabs = "") {
	const flat = JSON.stringify(value);
	const spaced = flat.replace(/("(?:[^"\\]|\\.)*")|([:,])/g, (_, text, mark) => text ?? `${mark} `);
	if (typeof value !== "object" || value === null || spaced.length + tabs.length * 4 <= 120) return spaced;
	const inner = `${tabs}\t`;
	const parts = Array.isArray(value)
		? value.map(v => inner + laid(v, inner))
		: Object.entries(value).map(([k, v]) => `${inner}${JSON.stringify(k)}: ${laid(v, inner)}`);
	const [open, close] = Array.isArray(value) ? "[]" : "{}";
	return `${open}\n${parts.join(",\n")}\n${tabs}${close}`;
}

// This script calls itself with `--try`, to stop calls that do not end.
if (process.argv[2] === "--try") {
	const { lines, broke } = await idle(process.argv[3], [JSON.parse(fs.readFileSync(0, "utf8"))]);
	fs.writeSync(1, JSON.stringify({ lines, broke }));
	process.exit(0);
}
if (process.argv[2] === "--list") {
	const names = fs.readdirSync(here).filter(f => /\.tsx?$/.test(f)).map(f => f.replace(/\.tsx?$/, ""));
	let count = 0;
	let files = 0;
	for (const name of names) {
		if (settings(name).skip) continue;
		const { never } = await idle(name, settings(name));
		if (never.length === 0) continue;
		console.log(`${name}: ${never.join(", ")}`);
		count += never.length;
		files++;
	}
	console.log(`${count} exported functions that no run enters, in ${files} fixtures`);
	process.exit(0);
}

const { TypeFlags: F, SymbolFlags } = ts;
const config = ts.getParsedCommandLineOfConfigFile(path.join(oracle, "tsconfig.json"), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic() {} });
const options = { ...config.options, rootDir: undefined, outDir: undefined, noEmit: true, typeRoots: [path.join(oracle, "node_modules/@rbxts")] };
const host = ts.createCompilerHost(options);
const files = new Map();
const readSource = host.getSourceFile;
host.getSourceFile = (file, ...rest) => {
	if (!files.has(file)) files.set(file, readSource(file, ...rest));
	return files.get(file);
};
host.getCurrentDirectory = () => oracle;

/** Why no value can be made. */
class CannotMake extends Error {}

/** What makes the values of a type, as `run/NAME.json` writes them. `turn` is 0, 1 or 2, for three that differ. */
function maker(checker, source) {
	const isRobloxOwn = symbol => /@rbxts[\\/](types|compiler-types)/.test(symbol?.declarations?.[0]?.getSourceFile().fileName ?? "");
	const typeOf = symbol => checker.getTypeOfSymbolAtLocation(symbol, source);
	const several = (type, turn, depth) => {
		const list = make(type.aliasTypeArguments?.[0] ?? type, turn, depth + 1);
		return Array.isArray(list) ? { $several: list } : list;
	};
	const answers = (signature, turn, depth) => {
		const given = signature.getReturnType();
		const bound = given.flags & F.TypeParameter ? checker.getBaseConstraintOfType(given) : undefined;
		const type = bound?.aliasSymbol ? bound : given;
		if (type.flags & (F.Void | F.Undefined)) return [];
		return [type.aliasSymbol?.name === "LuaTuple" ? several(type, turn, depth) : make(type, turn, depth + 1)];
	};
	function make(type, turn, depth = 0) {
		if (depth > 6) throw new CannotMake("a type that holds itself");
		const inside = (inner, on = turn) => make(inner, on, depth + 1);
		const { flags } = type;
		if (flags & (F.Undefined | F.Void)) return { $nil: true };
		if (flags & (F.Any | F.Unknown)) return [1, "s", true][turn % 3];
		if (flags & F.BooleanLiteral) return checker.typeToString(type) === "true";
		if (type.isStringLiteral() || type.isNumberLiteral()) return type.value;
		if (flags & F.Boolean) return turn % 2 === 0;
		if (flags & F.NumberLike) return [3, 0, 2][turn % 3];
		if (flags & (F.TemplateLiteral | F.StringMapping)) throw new CannotMake("a text of a pattern");
		if (flags & F.StringLike) return ["ab", "", "x"][turn % 3];
		if (flags & F.NonPrimitive) return {};
		if (flags & F.Never) throw new CannotMake("never");
		if (flags & F.ESSymbolLike) throw new CannotMake("a symbol");
		if (type.isUnion()) {
			let why;
			for (let i = 0; i < type.types.length; i++) {
				try {
					return inside(type.types[(turn + i) % type.types.length]);
				} catch (e) {
					if (!(e instanceof CannotMake)) throw e;
					why = e;
				}
			}
			throw why;
		}
		if (flags & (F.TypeParameter | F.IndexedAccess | F.Conditional | F.Index | F.Substitution)) {
			const bound = checker.getBaseConstraintOfType(type);
			if (flags & F.TypeParameter && (!bound || bound.flags & F.Unknown)) return [3, "ab", true][turn % 3];
			if (!bound || bound === type) throw new CannotMake("a type that waits for a type parameter");
			return inside(bound);
		}
		if (!(flags & (F.Object | F.Intersection))) throw new CannotMake(checker.typeToString(type));
		if (type.isIntersection()) {
			const plain = type.types.find(one => one.flags & (F.NumberLike | F.StringLike | F.BooleanLike));
			if (plain) return inside(plain);
		}
		// `LuaTuple` as an argument is a list; what a function answers with it is not, above.
		if (type.aliasSymbol?.name === "LuaTuple" && type.aliasTypeArguments) return inside(type.aliasTypeArguments[0]);
		if (checker.isTupleType(type)) return checker.getTypeArguments(type).map((one, i) => inside(one, turn + i));
		if (checker.isArrayType(type)) {
			const [one] = checker.getTypeArguments(type);
			return turn % 3 === 1 ? [] : [inside(one), inside(one, turn + 1)];
		}
		const name = type.symbol?.name;
		if (isRobloxOwn(type.symbol)) {
			const held = checker.getTypeArguments(type);
			if (["Map", "ReadonlyMap", "WeakMap"].includes(name)) return { $map: [[inside(held[0]), inside(held[1])]] };
			if (["Set", "ReadonlySet", "WeakSet"].includes(name)) return { $set: [inside(held[0])] };
			if (name === "Promise") return { $promise: inside(held[0]) };
			if (["Generator", "Iterable", "IterableIterator"].includes(name)) return { $gen: [inside(held[0]), inside(held[0], turn + 1)] };
			if (name === "IterableFunction") {
				const [one] = held;
				return { $iter: [turn, turn + 1].map(on => (one.aliasSymbol?.name === "LuaTuple" ? several(one, on, depth) : inside(one, on))) };
			}
			if (name === "ArrayLike") return [inside(checker.getIndexTypeOfType(type, ts.IndexKind.Number))];
			if (type.symbol.flags & SymbolFlags.Interface && !type.aliasSymbol) throw new CannotMake(`Roblox's ${name}`);
		}
		const [builds] = type.getConstructSignatures();
		const [called] = type.getCallSignatures();
		if (builds || called) {
			const made = {};
			if (builds) made.$class = [object(builds.getReturnType(), turn, depth + 1)];
			if (called) made.$fn = answers(called, turn, depth);
			const own = object(type, turn, depth);
			if (Object.keys(own).length > 0) made.with = own;
			return made;
		}
		if (type.symbol?.flags & SymbolFlags.Class) throw new CannotMake("an instance of a class");
		// An interface built on a list, a map or a set is one.
		const base = type.isClassOrInterface() ? checker.getBaseTypes(type).find(one => checker.getPropertyOfType(one, "size")) : undefined;
		if (base) return inside(base);
		return object(type, turn, depth);
	}
	/** The members of a type, by their names. */
	function object(type, turn, depth) {
		if (!(type.flags & F.Object || type.isIntersection())) return make(type, turn, depth);
		const inside = inner => make(inner, turn, depth + 1);
		const fields = [];
		for (const { keyType, type: held } of checker.getIndexInfosOfType(type)) fields.push([keyType.flags & F.NumberLike ? 1 : "a", inside(held)]);
		for (const property of checker.getPropertiesOfType(type)) {
			if (property.name === "prototype") continue;
			if (property.name.startsWith("__@")) throw new CannotMake("a symbol");
			const optional = property.flags & SymbolFlags.Optional;
			if (optional && turn % 2 === 1) continue;
			const held = typeOf(property);
			const value = inside(optional ? checker.getNonNullableType(held) : held);
			fields.push([property.name, property.flags & SymbolFlags.Method && value.$fn ? { $method: value.$fn } : value]);
		}
		return fields.some(([key]) => typeof key === "number") ? { $keys: fields } : Object.fromEntries(fields);
	}
	return { make, typeOf };
}

/** The numbers and texts that a function compares with, in a `case` or by `===`. */
function tested(declaration) {
	const found = new Set();
	const walk = node => {
		const sides = ts.isCaseClause(node) ? [node.expression] : ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken ? [node.left, node.right] : [];
		for (const side of sides) {
			if (ts.isNumericLiteral(side)) found.add(Number(side.text));
			else if (ts.isStringLiteral(side)) found.add(side.text);
		}
		ts.forEachChild(node, walk);
	};
	if (declaration) walk(declaration);
	return [...found];
}

/** Up to three calls for each of the exported functions `wanted`, and what makes a value for a declared name. */
function callsFor(name, wanted) {
	const file = sourceOf(name);
	const program = ts.createProgram([file], options, host);
	const source = program.getSourceFile(file);
	const types = program.getTypeChecker();
	const { make, typeOf } = maker(types, source);
	const calls = [];
	for (const symbol of types.getExportsOfModule(types.getSymbolAtLocation(source))) {
		if (!wanted.includes(symbol.name)) continue;
		try {
			const aliased = symbol.flags & SymbolFlags.Alias ? types.getAliasedSymbol(symbol) : symbol;
			const [signature] = typeOf(aliased).getCallSignatures();
			if (!signature) throw new CannotMake("no signature");
			const made = new Map();
			for (let turn = 0; turn < 3; turn++) {
				const args = [];
				if (signature.thisParameter) args.push({ $this: make(typeOf(signature.thisParameter), turn) });
				for (const [i, parameter] of signature.parameters.entries()) {
					// The last of the three gives each parameter a turn of its own.
					const value = make(typeOf(parameter), turn === 2 ? turn + i : turn);
					if (!parameter.valueDeclaration?.dotDotDotToken) args.push(value);
					else if (Array.isArray(value)) args.push(...value);
					else throw new CannotMake("what `...` takes");
				}
				made.set(JSON.stringify(args), [symbol.name, ...args]);
			}
			// And one for each number or text that it looks for.
			const [least] = made.values();
			for (const value of tested(signature.declaration)) {
				for (const [i, parameter] of signature.parameters.entries()) {
					const wants = typeof value === "number" ? F.NumberLike : F.StringLike;
					if (signature.thisParameter || !(typeOf(parameter).flags & wants)) continue;
					const args = least.with(i + 1, value);
					made.set(JSON.stringify(args.slice(1)), args);
				}
			}
			calls.push(...made.values());
		} catch (e) {
			if (!(e instanceof CannotMake)) throw e;
			console.log(`${name}: no call of ${symbol.name}: ${e.message}`);
		}
	}
	const given = wantedName => {
		const symbol = types.getSymbolsInScope(source, SymbolFlags.Value).find(one => one.name === wantedName);
		if (!symbol?.declarations?.some(one => one.getSourceFile() === source)) throw new CannotMake("not declared in the fixture");
		return make(typeOf(symbol), 0);
	};
	return { calls, given };
}

/** What a run with `calls` prints and which functions broke, or nothing when it does not end within ten seconds. */
function tried(name, one, calls) {
	const done = spawnSync(process.execPath, [import.meta.filename, "--try", name], { timeout: 10000, encoding: "utf8", input: JSON.stringify({ ...one, calls }) });
	return done.status === 0 ? JSON.parse(done.stdout) : undefined;
}

for (const name of process.argv.slice(2)) {
	const runs = settings(name);
	if (runs.skip) {
		console.log(`${name}: left out: ${runs.skip}`);
		continue;
	}
	const { never: wanted } = await idle(name, runs);
	if (wanted.length === 0) continue;
	const { calls: made, given } = callsFor(name, wanted);
	const first = { ...runs[0], given: { ...runs[0].given } };
	const before = first.calls ?? [];
	const unknown = new Set();
	const calls = [];
	for (const call of made) {
		for (;;) {
			const done = tried(name, first, [...before, call]);
			const lines = done?.lines;
			const text = JSON.stringify(call);
			const missing = lines?.join("\n").match(/([\w$]+) is not defined/)?.[1];
			if (missing && !unknown.has(missing)) {
				try {
					first.given[missing] = given(missing);
					continue;
				} catch (e) {
					if (!(e instanceof CannotMake)) throw e;
					unknown.add(missing);
					console.log(`${name}: no value for ${missing}: ${e.message}`);
				}
			}
			if (!lines) console.log(`${name}: does not end: ${text}`);
			else if (missing) console.log(`${name}: needs ${missing}: ${text}`);
			else if (done.broke.includes(call[0])) console.log(`${name}: only throws: ${text}`);
			else calls.push(call);
			break;
		}
	}
	if (calls.length > 0) {
		first.calls = [...before, ...calls];
		if (Object.keys(first.given).length === 0) delete first.given;
		runs[0] = first;
		fs.writeFileSync(settingsFile(name), `${laid(runs)}\n`);
	}
	const { never: left } = await idle(name, runs);
	console.log(`${name}: ${calls.length} calls for ${wanted.length - left.length} of ${wanted.length} functions${left.length > 0 ? `, none for ${left.join(", ")}` : ""}`);
}
process.exit(0);
