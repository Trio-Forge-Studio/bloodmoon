// node tests/fuzz/flamework.mjs [OPTION...] [FILE...]
// Compares Bloodmoon with stock roblox-ts and Flamework's transformer on generated programs that
// define macros of their own and call them, or on the files given, and shrinks what differs.
// Needs `node tests/reference/flamework/setup.mjs` once, and a built Bloodmoon (`BLOODMOON` names it).
//   --seed N     the first program; each has a seed of its own
//   --count N    how many programs, unless --seconds N runs out first
//   --keep N     how many differences of a kind to show; the rest are only counted
//   --group N    how many programs go in one project
//   --described  also put decorators on classes that Flamework describes
//   --met        programs of `meet_flamework.mjs` in place of macros: services, components, guards and
//                `Dependency` inside other features, and those inside them
//   --skip WORD  leave `text` (the text of a type) or `many` (`GenericMany`) out; can repeat
//   --stock      ask only roblox-ts, and show what it refuses: to try the generator
//   --raw        do not shrink
// A program has up to three files, each after a line `// @file NAME`: `main`, `lib`, which it
// imports, and `mid`, through which it can import `lib`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { parseArgs } from "node:util";
import { compilerOptions } from "../reference/flamework/options.mjs";
import { macros } from "./macros.mjs";
import { met } from "./meet_flamework.mjs";
import { shrink } from "./shrink.mjs";

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
	seed: { type: "string", default: "1" },
	count: { type: "string", default: "200" },
	seconds: { type: "string", default: "300" },
	keep: { type: "string", default: "3" },
	group: { type: "string", default: "25" },
	described: { type: "boolean", default: false },
	met: { type: "boolean", default: false },
	skip: { type: "string", multiple: true, default: [] },
	stock: { type: "boolean", default: false },
	raw: { type: "boolean", default: false },
} });
const until = Date.now() + 1000 * +values.seconds;

const packages = path.join(import.meta.dirname, "../reference/flamework");
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-flamework-")));
const away = process.cwd();
process.on("exit", () => {
	process.chdir(away);
	fs.rmSync(root, { recursive: true, force: true });
});

// ---- programs and their files

const FILES = ["main", "lib", "mid"];
/** The files of a program by name. */
export const split = text => new Map(text.split(/^(?=\/\/ @file \w+$)/m).filter(Boolean).map(part => {
	const [, name, body] = /^\/\/ @file (\w+)\n([^]*)$/.exec(part) ?? [undefined, "main", part];
	return [name, body];
}));
const join = files => FILES.filter(name => files.has(name)).map(name => `// @file ${name}\n${files.get(name)}`).join("");

/** A project of its own for each compiler. */
function project(name) {
	const dir = path.join(root, name);
	fs.mkdirSync(path.join(dir, "node_modules"), { recursive: true });
	for (const file of ["package.json", "default.project.json"]) fs.copyFileSync(path.join(packages, file), path.join(dir, file));
	for (const scope of fs.readdirSync(path.join(packages, "node_modules")).filter(n => !n.startsWith("."))) {
		const parts = scope.startsWith("@") ? fs.readdirSync(path.join(packages, "node_modules", scope)).map(n => `${scope}/${n}`) : [scope];
		for (const p of parts) {
			fs.mkdirSync(path.dirname(path.join(dir, "node_modules", p)), { recursive: true });
			fs.symlinkSync(path.join(packages, "node_modules", p), path.join(dir, "node_modules", p), "junction");
		}
	}
	const plugins = [{ transform: "rbxts-transformer-flamework", salt: "bloodmoon" }];
	fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify({ compilerOptions: { ...compilerOptions, plugins }, include: ["src"] }));
	return dir;
}

function lay(dir, programs) {
	for (const part of ["src", "out", "flamework.build"]) fs.rmSync(path.join(dir, part), { recursive: true, force: true });
	// Each has a folder, so that `./lib` is its own.
	for (const [i, text] of programs) {
		fs.mkdirSync(path.join(dir, "src", `p${i}`), { recursive: true });
		for (const [name, body] of split(text)) fs.writeFileSync(path.join(dir, "src", `p${i}`, `${name}.ts`), body);
	}
}

const made = (dir, i, text, ext) => [...split(text).keys()].map(name => `-- ${name}\n${fs.readFileSync(path.join(dir, "out", `p${i}`, `${name}${ext}`), "utf8")}`).join("\n");

/** Builds all of `texts` in one project. Those that are refused stop the others, so they leave it. */
function together(dir, texts, once) {
	const out = texts.map(() => undefined);
	const go = left => {
		while (left.length > 0) {
			lay(dir, left);
			const said = once(left);
			if (said === undefined) {
				for (const [i, text] of left) out[i] = { code: made(dir, i, text, ".luau"), text: made(dir, i, text, ".transformed.ts") };
				return;
			}
			if (said.size === 0) {
				if (left.length === 1) {
					out[left[0][0]] = { crash: said.crash };
					return;
				}
				const half = left.length >> 1;
				go(left.slice(0, half));
				return go(left.slice(half));
			}
			for (const [i, refused] of said) out[i] = { refused };
			left = left.filter(([i]) => !said.has(i));
		}
	};
	go(texts.map((text, i) => [i, text]));
	return out;
}

// ---- roblox-ts

const theirs = project("stock");
// The transformer looks for its project here.
process.chdir(theirs);
const require = createRequire(path.join(packages, "node_modules/roblox-ts/package.json"));
const load = file => require(path.join(packages, "node_modules/roblox-ts/out", file));
const ts = require("typescript");
const { DEFAULT_PROJECT_OPTIONS } = load("Shared/constants.js");
const { createProjectData } = load("Project/functions/createProjectData.js");
const { createProgramFactory } = load("Project/functions/createProgramFactory.js");
const { createPathTranslator } = load("Project/functions/createPathTranslator.js");
const { getParsedCommandLine } = load("Project/functions/getParsedCommandLine.js");
const { getChangedSourceFiles } = load("Project/functions/getChangedSourceFiles.js");
const { compileFiles } = load("Project/functions/compileFiles.js");
const { DiagnosticService } = load("TSTransformer/classes/DiagnosticService.js");

const kept = new Map();
let watcher;
function stockOnce() {
	DiagnosticService.flush();
	const said = new Map();
	// The transformer writes `flamework.build` later, when the next programs are already there.
	const later = globalThis.setTimeout;
	globalThis.setTimeout = () => 0;
	try {
		const data = createProjectData(path.join(theirs, "tsconfig.json"), { ...DEFAULT_PROJECT_OPTIONS, writeTransformedFiles: true });
		const { fileNames, options } = getParsedCommandLine(data);
		const host = ts.createIncrementalCompilerHost(options);
		const { getSourceFile } = host;
		host.getSourceFile = (file, ...rest) => {
			if (!file.includes("/node_modules/")) return getSourceFile.call(host, file, ...rest);
			if (!kept.has(file)) kept.set(file, getSourceFile.call(host, file, ...rest));
			return kept.get(file);
		};
		const builder = createProgramFactory(data, options)(fileNames, options, host);
		data.transformerWatcher = watcher;
		const result = compileFiles(builder.getProgram(), data, createPathTranslator(builder, data), getChangedSourceFiles(builder));
		watcher = data.transformerWatcher;
		if (!result.emitSkipped) return undefined;
		for (const d of result.diagnostics) {
			const [, i, name] = /\/src\/p(\d+)\/(\w+)\.ts$/.exec(d.file?.fileName ?? "") ?? [];
			if (i === undefined || said.has(+i)) continue;
			const { line, character } = d.file.getLineAndCharacterOfPosition(d.start ?? 0);
			said.set(+i, `${name}.ts:${line + 1}:${character + 1}: ${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, "\n")}`);
		}
		said.crash = result.diagnostics.map(d => ts.flattenDiagnosticMessageText(d.messageText, "\n")).join("\n");
	} catch (e) {
		said.crash = String(e?.stack ?? e);
	} finally {
		globalThis.setTimeout = later;
		DiagnosticService.flush();
	}
	return said;
}
const stock = texts => together(theirs, texts, stockOnce);

// ---- Bloodmoon

const ours = values.stock ? undefined : project("own");
const binary = path.resolve(away, process.env.BLOODMOON ?? path.join(import.meta.dirname, `../../bloodmoon${process.platform === "win32" ? ".exe" : ""}`));
if (ours && !fs.existsSync(binary)) throw new Error("run `blood build bloodmoon.main --dev -o bloodmoon.exe` first");

const own = texts => together(ours, texts, left => {
	const done = spawnSync(binary, ["-p", ours, "--writeTransformedFiles"], { cwd: ours, encoding: "utf8", timeout: 60_000 + 2_000 * left.length, maxBuffer: 1 << 28 });
	if (done.status === 0) return undefined;
	const said = new Map();
	const all = `${done.stdout}\n${done.stderr}`.replaceAll("\\", "/").replace(/\x1b\[[0-9;]*m/g, "");
	for (const [, i, rest] of all.matchAll(/^.*?\bp(\d+)\/(\w+\.ts:\d+:\d+.*)$/gm)) if (!said.has(+i)) said.set(+i, rest);
	said.crash = `exit ${done.status ?? done.signal}: ${all.trim().slice(0, 2000)}`;
	return said;
});

// ---- comparing them

const plain = text => text.split("\n")[0].replace(/^\w+\.ts:\d+:\d+:? (- )?/, "").replace(/'[^']*'/g, "'…'").replace(/`[^`]*`/g, "`…`");
const words = text => (text.match(/\w+|[^\w\s]/g) ?? []).sort().join(" ");

/** How the two disagree, or undefined. */
function verdict(x, y) {
	if (y.crash) return `crash: ${plain(y.crash).slice(0, 80)}`;
	if (x.crash) return undefined;
	if (x.refused) return y.refused ? undefined : `accepted: ${plain(x.refused)}`;
	if (y.refused) return `refused: ${plain(y.refused)}`;
	if (x.code === y.code) return undefined;
	return words(x.code) === words(y.code) ? "order" : "output";
}
const shows = (texts, kind) => {
	const x = stock(texts);
	const fits = x.map(t => kind.startsWith("crash") || (t.code !== undefined) !== kind.startsWith("accepted"));
	const y = own(texts.filter((_, i) => fits[i]));
	let next = 0;
	return texts.map((_, i) => fits[i] && verdict(x[i], y[next++]) === kind);
};

/** Makes each file of a program smaller, `main` first, for as long as that helps. */
function smaller(text, kind) {
	for (;;) {
		const before = text;
		for (const name of FILES) {
			const files = split(text);
			if (!files.has(name) || Date.now() > until) continue;
			const without = join(new Map([...files].filter(([other]) => other !== name)));
			if (name !== "main" && shows([without], kind)[0]) {
				text = without;
				continue;
			}
			const whole = body => join(new Map(files).set(name, body));
			text = whole(`${shrink(ts, files.get(name), tried => shows(tried.map(whole), kind), until).trim()}\n`);
		}
		if (text === before || Date.now() > until) return text;
	}
}

const seen = new Map();
let compared = 0;
let taken = 0;
function check(texts, names) {
	const x = stock(texts);
	const y = values.stock ? undefined : own(texts);
	for (let i = 0; i < texts.length; i++) {
		compared++;
		if (x[i].code !== undefined) taken++;
		let kind = values.stock ? (x[i].crash ?? x[i].refused) && `stock: ${plain(x[i].refused ?? x[i].crash)}` : verdict(x[i], y[i]);
		if (kind === undefined) continue;
		// What only shows beside other programs has to do with the order types are made in.
		const alone = values.stock || shows([texts[i]], kind)[0];
		if (!alone) kind += ", only among others";
		const group = seen.get(kind) ?? { count: 0, cases: new Set() };
		seen.set(kind, group);
		group.count++;
		if (group.cases.size >= +values.keep) continue;
		const small = values.raw || values.stock || !alone || Date.now() > until ? texts[i] : smaller(texts[i], kind);
		if (group.cases.has(small)) continue;
		group.cases.add(small);
		console.log(`==== ${names[i]}: ${kind}\n${small}`);
		if (values.stock) {
			console.log(`---- roblox-ts\n${x[i].refused ?? x[i].crash}`);
			continue;
		}
		const [left] = alone ? stock([small]) : [x[i]];
		const [right] = alone ? own([small]) : [y[i]];
		if (left.code && right.code) {
			const [a, b] = [left.code.split("\n"), right.code.split("\n")];
			const at = Math.max(0, a.findIndex((line, j) => line !== b[j]) - 3);
			console.log(`---- roblox-ts\n${a.slice(at, at + 14).join("\n")}\n---- Bloodmoon\n${b.slice(at, at + 14).join("\n")}`);
		} else console.log(`---- roblox-ts\n${left.code ?? left.refused ?? left.crash}\n---- Bloodmoon\n${right.refused ?? right.crash ?? right.code}`);
	}
}

if (positionals.length > 0) {
	check(positionals.map(f => fs.readFileSync(path.resolve(away, f), "utf8")), positionals);
} else {
	for (let n = 0; n < +values.count && Date.now() < until; n += +values.group) {
		const seeds = Array.from({ length: Math.min(+values.group, +values.count - n) }, (_, i) => +values.seed + n + i);
		check(seeds.map(seed => join(new Map(Object.entries(values.met ? met(seed) : macros(seed, { described: values.described, skip: values.skip }))))), seeds.map(seed => `seed ${seed}`));
	}
}
console.log(`compared ${compared} programs, ${taken} of which roblox-ts takes`);
for (const [kind, { count }] of [...seen].sort((x, y) => y[1].count - x[1].count)) console.log(`${count}\t${kind}`);
