// node tests/scripts/locals.mjs [--only TEXT] [--random N] [--seed N] [--theirs]
// Holds the count of local variables of `packages/compiler/src/luau/places.blood` against Luau's own compiler. A file with a function
// that has more than 200 at once, or that uses more than 200 of the functions around it (its upvalues), does not load, so
// Bloodmoon refuses it, and must refuse no file that loads.
// Each shape is a program with more and more variables: the files that stand first are found where Luau still takes
// the Luau of roblox-ts and where it does no more, and for the sizes around them Bloodmoon must say the same, with
// the same name.
//   --only TEXT  the shapes whose name has TEXT
//   --random N   as many programs of pieces drawn at random too (60), by --seed N (1)
//   --theirs     only says where Luau's limit is in each shape, without Bloodmoon
//   --lune       with --theirs: also where the limit is for `lune`, whose Luau is of another age, if it is elsewhere
// $BLOODMOON is the binary, or ./bloodmoon.exe. $BLOODMOON_LUAU is `bloodmoon-luau`, of `apps/bloodmoon-luau/`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { parseArgs } from "node:util";
import { random } from "../fuzz/gen.mjs";
import { compile } from "../fuzz/oracle.mjs";

const { values } = parseArgs({ options: {
	only: { type: "string", default: "" },
	random: { type: "string", default: "60" },
	seed: { type: "string", default: "1" },
	theirs: { type: "boolean", default: false },
	lune: { type: "boolean", default: false },
} });
/** What a shape imports. */
const modules = { "sent.ts": "export const sent = [1];\n" };
/** The largest size that is tried, and how far around the limit. */
const MOST = 260;
const AROUND = 2;

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-locals-"));
process.on("exit", () => fs.rmSync(dir, { recursive: true, force: true }));
const script = path.join(dir, "ask.luau");
// `host.load` gives the error of a source that does not compile.
fs.writeFileSync(script, `
local text = host.read("job")
local at = 1
while at <= #text do
	local stop = string.find(text, "\\n", at, true) :: number
	local size = tonumber(string.sub(text, at, stop - 1)) :: number
	local loaded, why = host.load(host.compile(string.sub(text, stop + 1, stop + size)), "p", {})
	host.tell(if loaded then "\\n" else string.gsub(tostring(why), "\\n", " ") .. "\\n")
	at = stop + size + 1
end
`);
const older = path.join(dir, "older.luau");
fs.writeFileSync(older, `
local fs, luau, stdio = require("@lune/fs"), require("@lune/luau"), require("@lune/stdio")
local text = fs.readFile("${path.join(dir, "job").replaceAll("\\", "/")}")
local at = 1
while at <= #text do
	local stop = string.find(text, "\\n", at, true) :: number
	local size = tonumber(string.sub(text, at, stop - 1)) :: number
	local source = string.sub(text, stop + 1, stop + size)
	local level = tonumber(string.match(source, "^%-%-!optimize (%d)")) or 1
	local done, why = pcall(luau.compile, source, { optimizationLevel = level })
	stdio.write(if done then "\\n" else string.match(tostring(why), "[^\\n]*") .. "\\n")
	at = stop + size + 1
end
`);
let judge = [process.env.BLOODMOON_LUAU ?? "bloodmoon-luau", script, path.join(dir, "job")];
/** What Luau says of each of `codes`, or "" of one that it takes. */
function refusals(codes) {
	if (codes.length === 0) return [];
	const job = path.join(dir, "job");
	fs.writeFileSync(job, codes.map(code => `${Buffer.byteLength(code)}\n${code}`).join(""));
	const done = spawnSync(judge[0], judge.slice(1), { encoding: "utf8", maxBuffer: 1 << 28 });
	if (done.error || done.status !== 0) throw done.error ?? new Error(done.stdout + done.stderr);
	const said = done.stdout.split("\n").slice(0, -1);
	if (said.length !== codes.length) throw new Error(`${said.length} answers for ${codes.length} programs: ${done.stdout.slice(0, 500)}`);
	return said;
}

// ---- The shapes ----

const HEAD = "declare function f(...all: unknown[]): number;\ndeclare const o: { a?: { b?: number }; c: number; d: string };\ndeclare const list: number[];\n";
const times = (n, line) => Array.from({ length: n }, (_, i) => line(i)).join("\n");
const uses = (n, name = "v") => times(n, i => `f(${name}${i});`);
/** `n` variables that all are in use at the same time. */
const live = n => `${times(n, i => `const v${i} = f(${i});`)}\n${uses(n)}`;

/** `n` variables, the first half in the file and the rest in a function around `inner`, which is how one can use them all. */
const around = (n, inner, line = i => `const v${i} = f(${i});`) => {
	const half = n >> 1;
	return `${times(half, line)}\nfunction outer() {\n${times(n - half, i => line(half + i))}\n${inner}\n}\nf(outer);`;
};
/** A function that uses them all, and `more`. */
const using = (n, more = "") => `f(() => {\n${uses(n)}\n${more}\n});`;
const fields = "const t = { x: 1 };\n";

const shapes = {
	"file": live,
	"file, exported": n => `${times(n, i => `export const v${i} = f(${i});`)}`,
	"file, exported and written": n => `${times(n, i => `export let v${i} = f(${i});`)}\n${times(n, i => `v${i} += 1;`)}`,
	"file, imported and used": n => `import { sent } from "./sent";\n${live(n)}\nf(sent);`,
	"function": n => `function g() {\n${live(n)}\n}\ng();`,
	"function in a function": n => `function g() {\nconst w = f();\nreturn () => {\n${live(n)}\nf(w);\n};\n}\ng();`,
	"arrow": n => `const g = () => {\n${live(n)}\n};\ng();`,
	"parameters": n => `function g(a: number, b: number, c: number) {\n${live(n)}\n}\nf(g);`,
	"only parameters": n => `function g(${Array.from({ length: n }, (_, i) => `v${i}: number`).join(", ")}) {}\nf(g);`,
	"parameters with defaults": n => `function g(a = f(), b = 2) {\n${live(n)}\n}\nf(g);`,
	"rest parameter": n => `function g(a: number, ...rest: number[]) {\n${live(n)}\nf(rest);\n}\nf(g);`,
	"pattern as parameter": n => `function g({ c, d }: typeof o, [e]: number[]) {\n${live(n)}\nf(c, d, e);\n}\nf(g);`,
	"method": n => `class C {\nm(a: number) {\n${live(n)}\n}\n}\nf(C);`,
	"static method": n => `class C {\nstatic m(a: number) {\n${live(n)}\n}\n}\nf(C);`,
	"constructor": n => `class C {\nx = 1;\nconstructor(a: number) {\n${live(n)}\n}\n}\nf(C);`,
	"method of an object": n => `f({ m(a: number) {\n${live(n)}\n} });`,
	"async": n => `async function g() {\n${live(n)}\n}\nf(g);`,
	"generator": n => `function* g() {\n${live(n)}\nyield 1;\n}\nf(g);`,
	"namespace": n => `namespace N {\n${live(n)}\nexport const x = 1;\n}\nf(N);`,
	"block": n => `const w = f();\n{\n${live(n)}\n}\nf(w);`,
	"after a block": n => `{\n${live(50)}\n}\n${times(n, i => `const w${i} = f(${i});`)}\n${uses(n, "w")}`,
	"two halves in blocks": n => `{\n${live(n)}\n}\n{\n${live(n)}\n}`,
	"if": n => `if (f() > 1) {\n${live(n)}\n} else {\n${live(n)}\n}`,
	"for of": n => `for (const x of list) {\n${live(n)}\n}`,
	"for of with places": n => `for (const [i, x] of pairs(list)) {\n${live(n)}\n}`,
	"for of a pattern": n => `for (const { c, d } of [o]) {\n${live(n)}\nf(c, d);\n}`,
	"for to": n => `for (let i = 0; i < 10; i++) {\n${live(n)}\n}`,
	"for with a closure": n => `for (let i = 0; i < 10; i++) {\nf(() => i);\n${live(n)}\n}`,
	"for of the shape of a while": n => `for (let i = f(); i < f(); i += f()) {\n${live(n)}\n}`,
	"while": n => `while (f() > 1) {\n${live(n)}\n}`,
	"while never": n => `while (false) {\n${live(n)}\n}`,
	"do while": n => `do {\n${live(n)}\n} while (f() > 1);`,
	"do while, asked at its end": n => `let w = 1;\ndo {\n${live(n)}\nw = v0;\n} while (w > 1);`,
	"switch": n => `switch (f()) {\ncase 1: {\n${live(n)}\nbreak;\n}\ncase 2:\nf();\n}`,
	"switch without a block": n => `switch (f()) {\ncase 1:\n${live(n)}\nbreak;\ncase 2:\nf();\n}`,
	"try": n => `try {\n${live(n)}\n} catch (e) {\nf(e);\n}`,
	"catch": n => `try {\nf();\n} catch (e) {\n${live(n)}\nf(e);\n}`,
	"after a return": n => `function g() {\n${live(20)}\nif (f() > 1) {\nreturn 1;\n} else {\nreturn 2;\n}\n}\nfunction h() {\n${live(n)}\nreturn 1;\n}\nf(g, h);`,
	"used once": n => times(n, i => `const v${i} = f(${i});\nf(v${i});`),
	"never used": n => times(n, i => `const v${i} = f(${i});`),
	"used by the next one": n => times(n, i => `const v${i} = ${i === 0 ? "f()" : `f(v${i - 1})`};`),
	"used in a function": n => times(n, i => `const v${i} = f(${i});\nf(() => v${i});`),
	"used in a function of the last statement": n => `${times(n, i => `const v${i} = f(${i});`)}\nf(() => {\n${uses(n)}\n});`,
	"used in a later block": n => `${times(n, i => `const v${i} = f(${i});`)}\nif (f() > 1) {\n${uses(n)}\n}`,
	"let without a value": n => `${times(n, i => `let v${i}: number;`)}\n${times(n, i => `v${i} = f();`)}\n${uses(n)}`,
	"let that is never written": n => `${times(n, i => `let v${i}: number | undefined;`)}\n${uses(n)}`,
	"numbers": n => `${times(n, i => `const v${i} = ${i};`)}\n${uses(n)}`,
	"strings": n => `${times(n, i => `const v${i} = "s${i}";`)}\n${uses(n)}`,
	"yes and no": n => `${times(n, i => `const v${i} = ${i % 2 === 0};`)}\n${uses(n)}`,
	"numbers, written": n => `${times(n, i => `let v${i} = ${i};`)}\n${times(n, i => `v${i}++;`)}\n${uses(n)}`,
	"numbers among others": n => `const a = 1;\nconst b = a + 2;\nconst c = b > 2 ? "x" : "y";\nconst d = \`\${c}z\`;\nconst e = -b;\nconst g = !e;\n${live(n)}\nf(a, b, c, d, e, g);`,
	"numbers by a number": n => `const a = 2;\n${times(n, i => `const v${i} = a * ${i};`)}\n${uses(n)}`,
	"fields of a table": n => `const t = { x: 1, y: "s" };\n${times(n, i => `const v${i} = t.x;`)}\n${uses(n)}`,
	"fields of a table that changes": n => `const t = { x: 1, y: "s" };\nt.x = 2;\n${live(n)}\nconst z = t.x;\nf(z);`,
	"fields of a table under a constant": n => `const k = "x";\nconst t = { [k]: 1 };\n${times(n, i => `const v${i} = t.x;`)}\n${uses(n)}`,
	"fields of a table by a constant": n => `const k = "x";\nconst t: Record<string, number> = { x: 1 };\n${times(n, i => `const v${i} = t[k];`)}\n${uses(n)}`,
	"tables of which only fields are read": n => `${times(n, i => `const t${i} = { x: ${i} };`)}\n${times(n, i => `f(t${i}.x);`)}`,
	"what a set has": n => `const s = new Set(["a", "b"]);\n${times(n, i => `const v${i} = s.has("a");`)}\n${uses(n)}`,
	"what a map has": n => `const m = new Map([["a", 1]]);\n${times(n, i => `const v${i} = m.get("a");`)}\n${uses(n)}`,
	"whether a table is there": n => `const t = { x: 1 };\n${times(n, i => `const v${i} = !t;`)}\n${uses(n)}`,
	"one of two by a table": n => `const t = { x: 1 };\n${times(n, i => `const v${i} = t ? 1 : 2;`)}\n${uses(n)}`,
	"what a table is or": n => `const t = { x: 1 };\n${times(n, i => `const v${i} = t && ${i};`)}\n${uses(n)}`,
	"whether an empty list is there": n => `const t: number[] = [];\n${times(n, i => `const v${i} = !t;`)}\n${uses(n)}`,
	"in a table that is there": n => `const t = { x: 1 };\nif (t) {\n${live(n)}\n}`,
	"in a branch of what is known": n => `const yes = true;\nif (yes) {\n${live(n)}\n} else {\n${live(2 * n)}\n}`,
	"as const": n => `const t = { x: 1, y: { z: 2 } } as const;\n${times(n, i => `const v${i} = t.y.z;`)}\n${uses(n)}`,
	"enum": n => `enum E { A, B }\n${live(n)}\nf(E.A);`,
	"enums": n => times(n, i => `enum E${i} { A, B }`),
	"functions": n => `${times(n, i => `function g${i}() {}`)}\n${uses(n, "g")}`,
	"functions, before they stand": n => `${uses(n, "g")}\n${times(n, i => `function g${i}() {}`)}`,
	"classes": n => `${times(n, i => `class C${i} {}`)}\n${uses(n, "C")}`,
	"patterns of an object": n => `${times(n, i => `const { c: v${i} } = o;`)}\n${uses(n)}`,
	"patterns of a call": n => `${times(n, i => `const [v${i}] = list.move(0, 1, 2);`)}\n${uses(n)}`,
	"patterns with defaults": n => `${times(n, i => `const { a: v${i} = f() } = o;`)}\n${uses(n)}`,
	"many in one pattern": n => `const [${Array.from({ length: n }, (_, i) => `v${i}`).join(", ")}] = list;\n${uses(n)}`,
	"optional chains": n => `${times(n, i => `const v${i} = o.a?.b;`)}\n${uses(n)}`,
	"optional chains, used once": n => times(n, () => "f(o.a?.b);"),
	"counted up in the middle": n => times(n, i => `f(list[${i}]++);`),
	"counted up in the middle and kept": n => `${times(n, i => `const v${i} = list[${i}]++;`)}\n${uses(n)}`,
	"names that temporaries have too": n => `${times(n, i => `const _${i} = f(${i});`)}\nf(list[0]++, o.a?.b);\n${uses(n, "_")}`,
	"names that the results of chains have too": n => `${times(n, i => `const _result_${i} = o.a?.b;`)}\n${uses(n, "_result_")}`,
	"loops with the names of temporaries": n => `const _k = f();\nconst _v = f();\nfor (const [_i, _value] of pairs(list)) {\n${live(n)}\nf(list[_i]++, _value, o.a?.b);\n}\nf(_k, _v);`,
	"a loop with the name of its copy": n => `for (let _i = 0; _i < 10; _i++) {\nf(() => _i);\n${live(n)}\n}`,
	"and, or": n => `${times(n, i => `const v${i} = o.a || f();`)}\n${uses(n)}`,
	"another name for the same": n => `${times(n, i => `const v${i} = ${i === 0 ? "f()" : "v0"};`)}\n${uses(n)}`,
	"level 0": n => `${live(n)}`,
	"level 0, used once": n => times(n, i => `const v${i} = f(${i});\nf(v${i});`),
	"level 0, numbers": n => `${times(n, i => `const v${i} = ${i};`)}\n${uses(n)}`,
	"level 2, used once": n => times(n, i => `const v${i} = f(${i});\nf(v${i});`),
	"upvalues": n => around(n, using(n)),
	"upvalues, each used twice": n => around(n, using(n, uses(n))),
	"upvalues, by two functions inside": n => around(n, `f(() => {\nf(() => {\n${times(n >> 1, i => `f(v${i});`)}\n});\nf(() => {\n${times(n - (n >> 1), i => `f(v${(n >> 1) + i});`)}\n});\n});`),
	"upvalues, of a function further in": n => around(n, `f(() => () => {\n${uses(n)}\n});`),
	"upvalues, written": n => around(n, `f(() => {\n${times(n, i => `v${i} = f();`)}\n});`, i => `let v${i} = f(${i});`),
	"upvalues, counted up": n => around(n, `f(() => {\n${times(n, i => `v${i} += 1;`)}\n});`, i => `let v${i} = f(${i});`),
	"upvalues, numbers": n => around(n, using(n), i => `const v${i} = ${i};`),
	"upvalues, numbers and others": n => around(n, using(n), i => (i % 4 === 0 ? `const v${i} = ${i};` : `const v${i} = f(${i});`)),
	"upvalues, numbers that are written": n => around(n, `${times(n >> 2, i => `v${i}++;`)}\n${using(n)}`, i => `let v${i} = ${i};`),
	"upvalues, functions": n => around(n, `f(() => {\n${uses(n)}\n});`, i => `function v${i}() {}`),
	"upvalues, method": n => around(n, `class C {\nm() {\n${uses(n)}\n}\n}\nf(C);`),
	"upvalues, method that uses this": n => around(n - 1, `class C {\nx = f();\nm() {\nf(() => {\n${uses(n - 1)}\nf(this.x);\n});\n}\n}\nf(C);`),
	"upvalues, try": n => around(n, `try {\n${uses(n)}\n} catch (e) {\nf(e);\n}`),
	"upvalues, async": n => around(n, `f(async () => {\n${uses(n)}\n});`),
	"upvalues, generator": n => around(n, `f(function* () {\n${uses(n)}\nyield 1;\n});`),
	// With a parameter, a variable of a loop, an import and `TS`, in a file that declares few more than these.
	"upvalues, of every kind": n => {
		const m = n - 4;
		const half = m >> 1;
		return `import { sent } from "./sent";\n${times(half, i => `const v${i} = f(${i});`)}\nfunction outer(p: number) {\nfor (const x of list) {\n${times(m - half, i => `const v${half + i} = f(${half + i});`)}\nf(async () => {\n${uses(m)}\nf(sent, p, x);\nawait Promise.resolve(1);\n});\n}\n}\nf(outer);`;
	},
	"upvalues, never used by a branch": n => around(n, `f(() => {\nif (false) {\n${uses(n)}\n}\n});`),
	"upvalues, after a return": n => around(n, `f(() => {\nif (f() > 1) return 1;\nelse return 2;\n${uses(n)}\n});`),
	"upvalues, behind what is known": n => around(n, `const no = false;\nf(() => {\n${times(n, i => `f(no && v${i}, no ? v${i} : 1);\nif (v${i} && no) f();`)}\n});`),
	"upvalues, a side that is never worked out": n => `const no = false;\nconst d = f();\n${around(n, `f(() => {\n${uses(n)}\nf(no ? d : f(), !no ? f() : d, \`a\${no ? d : 1}\`);\n});`)}`,
	"upvalues, behind an and": n => `const no = false;\nconst d = f();\n${around(n, `f(() => {\n${uses(n)}\nif (f() > 1 && no) {\nf(d);\n}\nif (f() > 1 && no) {\nf(d);\n} else {\nf();\n}\nif (d && no) f(d);\n});`)}`,
	"upvalues, behind an and in a while": n => `const no = false;\nconst d = f();\n${around(n, `f(() => {\n${uses(n)}\nwhile (f() > 1 && no) {\nf(d);\n}\n});`)}`,
	"behind an and": n => `const no = false;\nif (f() > 1 && no) {\n${live(n)}\n}\nf();`,
	"upvalues, fields of a table":n => around(n, using(n), i => `const v${i} = { x: ${i} };`),
	"upvalues, what a table that is a constant says": n => fields + around(n, `f(() => {\n${times(n, i => `f(v${i});`)}\n});`, i => `const v${i} = t.x;`),
	"upvalues, a function that is called": n => around(n - 1, `function h() {\nreturn 1;\n}\n${using(n - 1, "h();")}`),
	"upvalues, level 0": n => around(n, using(n)),
	"upvalues, level 0, numbers": n => around(n, using(n), i => `const v${i} = ${i};`),
	"upvalues, level 2": n => around(n, using(n)),
	"upvalues, level 2, numbers": n => around(n, using(n), i => `const v${i} = ${i};`),
	"upvalues, level 2, what builtins make": n => around(n, using(n), i => (i % 2 ? `const v${i} = math.abs(${i});` : `const v${i} = math.pi;`)),
	"upvalues, level 2, a function that is called": n => around(n - 1, `function h() {\nreturn 1;\n}\n${using(n - 1, "h();")}`),
};
const cases = Object.entries(shapes).map(([name, make]) => {
	const level = /(?:^|, )level (\d)/.exec(name)?.[1];
	return { name, make: n => `${level ? `//!optimize ${level}\n` : ""}${HEAD}${make(n)}\nexport {};\n` };
});

// Programs of pieces drawn at random. Each piece declares what its number names, or nothing.
const PIECES = [
	i => `const v${i} = f(${i});`, i => `const v${i} = f(${i});`, i => `const v${i} = f(${i});`,
	i => `let v${i} = f(${i});\nv${i} += 1;`, i => `let v${i} = ${i};\nif (f() > 2) v${i} = 3;`,
	i => `const v${i} = ${i};`, i => `const v${i} = "s${i}";`, i => `const v${i} = ${i} * 2 + 1;`, i => `const v${i} = !${i % 2 === 0};`,
	i => `const v${i} = [f()];`, i => `const v${i} = { x: ${i}, y: "s" };`, i => `const v${i} = { x: ${i} }.x;`,
	i => `const v${i} = o.a?.b;`, i => `const v${i} = o.a?.b ?? f();`, i => `const v${i} = f() > 1 ? f() : 2;`,
	i => `const { c: v${i} } = o;`, i => `const { c: v${i}, d: w${i} } = o;\nf(w${i});`, i => `const [v${i}] = list;`, i => `const [, v${i} = f()] = list;`,
	i => `const v${i} = list[${i}]++;`, i => `const v${i} = list.map(x => x + 1);`, i => `const v${i} = [...list, 1];`, i => `const v${i} = { ...o };`,
	i => `function v${i}(a: number) {\nconst b = f(a);\nreturn b;\n}`, i => `class v${i} {\nx = f();\n}`, i => `enum v${i} { A, B }`,
	i => `let v${i}: number | undefined;\nfor (const x of list) {\nconst y = f(x);\nv${i} = y;\n}`,
	i => `let v${i} = 0;\nfor (let k = 0; k < 3; k++) {\nv${i} += k;\n}`, i => `let v${i} = 0;\nfor (let k = 0; k < 3; k++) {\nf(() => k);\nv${i} += 1;\n}`,
	i => `let v${i} = 0;\nwhile (v${i} < 3) {\nconst q = v${i}++;\nf(q);\n}`, i => `let v${i} = 0;\ndo {\nconst q = f();\nv${i} += q;\n} while (v${i} < 3);`,
	i => `let v${i} = 1;\ntry {\nv${i} = f();\n} catch (e) {\nf(e);\n}`, i => `let v${i} = 1;\nswitch (f()) {\ncase 1:\nv${i} = 2;\nbreak;\ndefault:\nv${i} = 3;\n}`,
	// Names that begin as a temporary's does, so that the two meet.
	i => `const _${i} = f(${i});\nconst v${i} = list[${i}]++;\nf(_${i});`, i => `const _value_${i} = o.a?.b ?? f();\nconst v${i} = f(_value_${i}, o.a?.b);`,
	i => `let v${i} = 0;\nfor (const _value of list) {\nv${i} += o.a?.b ?? _value;\n}`, i => `let v${i} = 0;\nfor (const [_, _v] of pairs(list)) {\nv${i} += list[_]++ + _v;\n}`,
	i => `let v${i} = 0;\nfor (let _i = 0; _i < 3; _i++) {\nf(() => _i);\nv${i} += list[_i]++;\n}`, i => `const _result_${i} = o.a?.b;\nfunction v${i}(_result: number) {\nreturn o.a?.b ?? f(_result, _result_${i});\n}`,
	i => `const v${i} = f(${i});\n{\nconst r = f(v${i});\nf(() => r);\n}`, i => `const v${i} = \`a\${${i}}\`;`, i => `const v${i} = "a" + "b${i}";`,
];
const PLACES = [
	body => body, body => body, body => `function g(a: number, b: string) {\n${body}\n}\nf(g);`, body => `class K {\nm(a: number) {\n${body}\n}\n}\nf(K);`,
	body => `const g = async () => {\n${body}\n};\nf(g);`, body => `for (const x of list) {\nf(x);\n${body}\n}`, body => `const u = f();\nf(() => {\n${body}\nf(u);\n});`,
	body => `if (f() > 1) {\nf();\n} else if (f() > 2) {\n${body}\n}`,
];
// Each piece alone, five of it beside plain ones.
PIECES.forEach((piece, k) => {
	const five = [900, 901, 902, 903, 904];
	cases.push({ name: `piece ${k}`, make: n => `${HEAD}${five.map(piece).join("\n")}\n${live(n)}\n${five.map(i => `f(v${i});`).join("\n")}\nexport {};\n` });
});
for (let k = 0; k < +values.random; k++) {
	const draw = random(+values.seed * 1000 + k);
	const pick = list => list[Math.floor(draw() * list.length)];
	const place = pick(PLACES);
	const drawn = Array.from({ length: 700 }, (_, i) => ({ text: pick(PIECES)(i), kept: draw() < 0.8, inside: draw() < 0.2, far: draw() }));
	cases.push({ name: `random ${+values.seed * 1000 + k}`, most: 700, make: n => {
		const all = drawn.slice(0, n);
		const early = i => Math.min(n - 1, i + Math.floor(drawn[i].far * 6));
		const lines = all.map((p, i) => [p.text, ...all.flatMap((q, j) => (!q.kept && early(j) === i ? [`f(v${j});`] : []))].join("\n"));
		const ends = all.flatMap((p, i) => (p.kept ? [p.inside ? `f(() => v${i});` : `f(v${i});`] : []));
		return `${HEAD}${place([...lines, ...ends].join("\n"))}\nexport {};\n`;
	} });
}

// ---- The limit in each ----

const chosen = cases.filter(c => c.name.includes(values.only));
// What roblox-ts made of each size, as it is slow.
for (const c of chosen) c.made = new Map();
const LOCALS = /Out of (?:local|upvalue) registers when trying to allocate (\S+): /;
/** Asks for the size `n` of each `[case, n]`, by roblox-ts and Luau. */
function ask(list) {
	const out = [];
	for (let i = 0; i < list.length; i += 100) {
		const part = list.slice(i, i + 100);
		const fresh = part.filter(([c, n]) => !c.made.has(n));
		if (fresh.length > 0) compile(fresh.map(([c, n]) => c.make(n)), { modules }).forEach((m, k) => fresh[k][0].made.set(fresh[k][1], m));
		const made = part.map(([c, n]) => c.made.get(n));
		const bad = made.findIndex(m => m.code === undefined);
		if (bad >= 0) throw new Error(`${part[bad][0].name}, ${part[bad][1]}: ${made[bad].crash ?? made[bad].problems.map(p => p.text).join("; ")}`);
		const said = refusals(made.map(m => m.code));
		out.push(...said.map((why, k) => ({ why, code: made[k].code })));
	}
	return out;
}
/** Finds the last size of each shape that fits, and the first that does not. */
function search() {
	for (const c of chosen) [c.fits, c.not] = [1, (c.most ?? MOST) + 1];
	for (;;) {
		const open = chosen.filter(c => c.not - c.fits > 1);
		if (open.length === 0) break;
		const said = ask(open.map(c => [c, (c.fits + c.not) >> 1]));
		open.forEach((c, i) => {
			const n = (c.fits + c.not) >> 1;
			// Another limit of Luau's is none that is counted here.
			if (said[i].why !== "" && !LOCALS.test(said[i].why)) c.other = said[i].why;
			if (said[i].why === "") c.fits = n; else c.not = n;
		});
	}
}
search();
const sizes = chosen.flatMap(c => {
	const last = c.most ?? MOST;
	return Array.from({ length: 2 * AROUND }, (_, i) => c.fits - AROUND + 1 + i).filter(n => n >= 1 && n <= last).map(n => [c, n]);
});
if (values.theirs) {
	const told = c => `${c.not > (c.most ?? MOST) ? "no limit" : `${c.fits} fit`}${c.other ? `; ${c.other}` : ""}`;
	const first = chosen.map(told);
	if (values.lune) {
		judge = ["lune", "run", older];
		for (const c of chosen) delete c.other;
		search();
	}
	chosen.forEach((c, i) => console.log(`${c.name}: ${first[i]}${told(c) === first[i] ? "" : `, in lune ${told(c)}`}`));
	process.exit(0);
}
const theirs = ask(sizes);
/** Where a program is let through that Luau has no place for, and why: what may be a constant is not counted. */
const LET_THROUGH = {
	"what a table is or": "`t and 1` is a constant unless something gets `t` whole, which it does here, and `places.blood` does not look at that",
};
const { each } = await import("../fuzz/bloodmoon.mjs");
let wrong = 0;
const say = text => {
	console.log(text);
	wrong++;
};
let refused = 0;
let others = 0;
let through = 0;
for (let i = 0; i < sizes.length; i += 100) {
	const ours = each(sizes.slice(i, i + 100).map(([c, n]) => c.make(n)), { modules });
	ours.forEach((y, k) => {
		const [c, n] = sizes[i + k];
		const { why, code } = theirs[i + k];
		const at = `${c.name}, ${n}`;
		const name = LOCALS.exec(why)?.[1];
		if (y.crash) return say(`${at}: ${y.crash}`);
		const said =
			/Luau allows 200 local variables at once in a (?:function|file), and (?:`([^`]+)` is|this needs) one more/.exec(y.refused ?? "") ??
			/Luau lets a function use 200 variables of the functions around it, and (?:`([^`]+)` is one too many for the function|the function) on line \d+/.exec(y.refused ?? "");
		if (y.refused !== undefined && !said) return say(`${at}: Bloodmoon refuses it for something else: ${y.refused}`);
		if (why !== "" && name === undefined) {
			others++;
			return said ? undefined : console.log(`${at}: another limit: ${why}`);
		}
		if (!said) return name === undefined ? (y.code === code ? undefined : say(`${at}: other Luau`)) : LET_THROUGH[c.name] ? (through++, undefined) : say(`${at}: Luau has no place for ${name}, and Bloodmoon does not say so`);
		refused++;
		if (name === undefined) return say(`${at}: Luau takes it, and Bloodmoon does not: ${y.refused}`);
		// What is `this` in TypeScript is `self` in Luau.
		if (said[1] !== undefined ? said[1] !== (name === "self" ? "this" : name) : !name.startsWith("_") && name !== "TS") say(`${at}: Luau has no place for ${name}, Bloodmoon for ${said[1] ?? "one of its own"}`);
	});
}
console.log(`${sizes.length} programs of ${chosen.length} shapes: ${refused} refused by both, ${others} beyond another limit of Luau's, ${through} let through as we know, ${wrong} wrong`);
process.exitCode = wrong > 0 ? 1 : 0;
