// Runs programs of `gen.mjs` as JavaScript, and Luau made of them, and answers what each printed. Both have the
// same bodies for the functions that the programs only declare: `bodies.js` and `bodies.luau`. How a value is
// written, and what stands in for Roblox, is that of `../scripts/run.mjs`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { lune } from "../scripts/compiles.mjs";

const here = import.meta.dirname;
const tests = path.join(here, "..");
const include = path.join(tests, "../packages/compiler/runtime");
const read = file => fs.readFileSync(path.join(tests, file), "utf8");

/** Puts something in the place of `from`, which has to be there once: the file is another one's. */
function swap(file, text, from, to) {
	if (text.split(from).length !== 2) throw new Error(`tests/fuzz/sides.mjs looks for this in tests/${file}, and it is not there once: ${from}`);
	return text.replace(from, () => to);
}

const js = (() => {
	const file = "scripts/run/prelude.js";
	let text = read(file);
	const print = "	const print = (...args)";
	text = swap(file, text, print, `	globalThis.__show = show;\n${print}`);
	// A program may ask for a text of any length.
	const rep = "			return Array.from({ length: Math.max(n, 0) }";
	return swap(file, text, rep, `			n = Math.floor(n);\n			if (n > 1e6) throw new RangeError("too long");\n${rep}`);
})();
const luau = (() => {
	const file = "scripts/run/lune.luau";
	let text = read(file);
	const start = "	local function body()";
	text = swap(file, text, start, `${read("fuzz/bodies.luau")}\n${start}`);
	// Half of a character, as `sub` can leave it, is no text that the answer could hold.
	const quoted = "		return '\"' .. string.gsub(placed(v),";
	return swap(file, text, quoted, `		if not utf8.len(v) then\n			v = string.gsub(v, "[\\128-\\255]", function(byte)\n				return string.format("<%02x>", string.byte(byte))\n			end)\n		end\n${quoted}`);
})();
const prelude = new vm.Script(js, { filename: "prelude.js" });
const bodies = new vm.Script(read("fuzz/bodies.js"), { filename: "bodies.js" });

/** A line of JavaScript as it is, and without the fields that are `undefined`, which a table of Luau cannot have. */
export const plain = line => line.replace(/\uE000( and )?/g, (_, and, at) => (and && !line.slice(0, at).endsWith("{") ? ", " : "")).replaceAll("\uE001", "");
export const present = line => line.replace(/\uE000[^\uE001]*\uE001/g, "").replace(/\b(class|function)\{\}/g, "$1");

/**
 * What `text` prints as JavaScript: `{ lines, why }`. One that ends with an error has "error" as its last line, and
 * `why` is what the error says. Fields that are `undefined` stand between two marks, see `present`. `"endless"` when it does not end, `"unread"` when JavaScript cannot read it.
 */
export function runJs(ts, text) {
	const { outputText } = ts.transpileModule(text, {
		fileName: "p.ts",
		compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, strict: true, experimentalDecorators: true },
	});
	const lines = [];
	let why;
	const context = vm.createContext({
		__print: line => lines.push(line),
		__run: "{}",
		__failed: e => {
			why = String(e?.message ?? e);
		},
		setTimeout,
	});
	prelude.runInContext(context);
	bodies.runInContext(context);
	try {
		vm.runInContext(`(() => {
	const module = { exports: {} };
	try {
		((exports, module) => {${outputText}
})(module.exports, module);
	} catch (e) {
		__failed(e);
	}
})()`, context, { filename: "p.js", timeout: 400 });
	} catch (e) {
		if (e.code === "ERR_SCRIPT_EXECUTION_TIMEOUT") return "endless";
		if (e.name === "SyntaxError") return "unread";
		throw e;
	}
	return why === undefined ? { lines } : { lines: [...lines, "error"], why };
}

/** The same for each of `codes`, which are Luau, in one process. */
export function runLuau(codes) {
	if (codes.length === 0) return [];
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-both-"));
	try {
		const [script, jobs, answers] = ["side.luau", "jobs.json", "lines.json"].map(f => path.join(dir, f));
		fs.writeFileSync(script, luau);
		fs.writeFileSync(jobs, JSON.stringify(codes.map(code => ({ name: "p", luau: code, run: {} }))));
		const done = spawnSync(lune(), ["run", script, jobs, answers, include], { encoding: "utf8", timeout: 4000 + 150 * codes.length, env: { ...process.env, LUNE_LUAU_JIT: process.env.LUNE_LUAU_JIT ?? "false" } });
		if (done.error?.code === "ENOENT") throw done.error;
		if (done.error || done.status !== 0) {
			if (codes.length === 1) return [done.error?.code === "ETIMEDOUT" ? "endless" : { lines: ["error"], why: `Lune ends: ${(done.stderr + done.stdout).slice(0, 300)}` }];
			// One of them ends the process; halve until it is alone.
			const half = codes.length >> 1;
			return [...runLuau(codes.slice(0, half)), ...runLuau(codes.slice(half))];
		}
		return JSON.parse(fs.readFileSync(answers, "utf8")).map(said => {
			// Lune writes an empty list as `{}`. What a file exports, the last calls of the program show.
			const all = Array.isArray(said) ? said : [];
			const lines = all.filter(line => !line.startsWith("export "));
			const why = lines.find(line => line.startsWith("error: "))?.slice(7).replace(/^"\(place\) (.*)"$/, "$1");
			return { lines: lines.map(line => (line.startsWith("error: ") ? "error" : line)), ...(why !== undefined && { why }) };
		});
	} finally {
		fs.rmSync(dir, { recursive: true, force: true });
	}
}
