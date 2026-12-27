// The projects of `meet_files.mjs` under other options, for `meet.mjs --options`: whole builds by both command lines,
// and every file they write, with `declaration` also the `.d.ts` files. Each seed has the next options of the list.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { JSX, project } from "./meet_files.mjs";

const binary = path.resolve(process.env.BLOODMOON ?? path.join(import.meta.dirname, "../../bloodmoon.exe"));
const oracle = path.join(import.meta.dirname, "../../oracle");
const stock = path.join(oracle, "node_modules/roblox-ts/out/CLI/cli.js");
const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-options-")));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));

/** `compilerOptions` that join those of `oracle/tsconfig.json`, and words for the command line. */
export const OPTIONS = [
	{ declaration: true }, { words: ["--optimizedLoops=false"] }, { target: "ES5" }, { target: "ES2015", useDefineForClassFields: true }, { useDefineForClassFields: false }, { target: "ES2021", declaration: true, words: ["--optimizedLoops=false"] },
	{ noUncheckedIndexedAccess: true, declaration: true }, { exactOptionalPropertyTypes: true }, { declaration: true, declarationMap: true, removeComments: true }, { preserveConstEnums: true, isolatedModules: true }, { incremental: true, declaration: true, stripInternal: true }, { emitDecoratorMetadata: true }, { target: "ES2017", strictFunctionTypes: false, noImplicitThis: false, words: ["--type", "package"] },
	{ words: ["--type", "model", "--optimizedLoops=false"], declaration: true }, { verbatimModuleSyntax: false, noImplicitAny: false, useUnknownInCatchVariables: false },
];

let sides;
function lay(name) {
	const dir = path.join(temp, name);
	fs.mkdirSync(path.join(dir, "node_modules"), { recursive: true });
	for (const file of ["package.json", "default.project.json"]) fs.copyFileSync(path.join(oracle, file), path.join(dir, file));
	fs.cpSync(path.join(oracle, "node_modules/@rbxts"), path.join(dir, "node_modules/@rbxts"), { recursive: true });
	return dir;
}
const config = JSON.parse(fs.readFileSync(path.join(oracle, "tsconfig.json"), "utf8"));
const clean = text => text.replaceAll("\\", "/").replace(/\x1b\[[0-9;]*m/g, "");
/** Builds `files` in `dir`: what was written, or what was said, and by project what was wrong first. */
async function build(dir, files, { words = [], ...options }, command) {
	for (const part of ["src", "out", "node_modules/.cache"]) fs.rmSync(path.join(dir, part), { recursive: true, force: true });
	for (const [name, text] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(dir, "src", name)), { recursive: true });
		fs.writeFileSync(path.join(dir, "src", name), text);
	}
	fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify({ ...config, compilerOptions: { ...config.compilerOptions, ...options } }));
	const { code, said } = await new Promise(done => {
		let said = "";
		const child = spawn(command[0], [...command.slice(1), "-p", dir, "--noInclude", ...words], { stdio: ["ignore", "pipe", "pipe"] });
		child.stdout.on("data", x => (said += x));
		child.stderr.on("data", x => (said += x));
		child.on("close", code => done({ code, said: clean(said) }));
	});
	const wrong = new Map();
	if (code !== 0) for (const [line, i] of said.matchAll(/^.*?\bp(\d+)\/[\w./]*:\d+:\d+.*$/gm)) if (!wrong.has(i)) wrong.set(i, line.replace(/^.*?(?=\bp\d+\/)/, ""));
	const out = {};
	const top = path.join(dir, "out");
	if (code === 0 && fs.existsSync(top)) for (const e of fs.readdirSync(top, { recursive: true, withFileTypes: true })) if (e.isFile() && !e.name.endsWith(".tsbuildinfo")) out[clean(path.relative(top, path.join(e.parentPath, e.name)))] = fs.readFileSync(path.join(e.parentPath, e.name), "utf8");
	return { code, said, wrong, out };
}

/** Both builds of the `many` projects of `seed`. Answers what differs, and how many projects both take. */
export async function built(seed, many = 20) {
	sides ??= [lay("stock"), lay("own")];
	const options = OPTIONS[seed % OPTIONS.length];
	let files = { ...JSX };
	for (let i = 0; i < many; i++) for (const [name, text] of Object.entries(project(seed * 1000 + i))) files[`p${i}/${name}`] = text;
	const finds = [];
	const of = i => Object.fromEntries(Object.entries(files).filter(([name]) => name.startsWith(`p${i}/`)));
	const about = JSON.stringify(options);
	const number = i => seed * 1000 + +i;
	for (let round = 0; round < 40; round++) {
		const [theirs, ours] = await Promise.all([build(sides[0], files, options, [process.execPath, stock]), build(sides[1], files, options, [binary])]);
		if (theirs.code === 0 && ours.code === 0) {
			for (const name of new Set([...Object.keys(theirs.out), ...Object.keys(ours.out)])) {
				if (theirs.out[name] !== ours.out[name]) finds.push({ what: "other output", options: about, project: number(/^p(\d+)/.exec(name)?.[1] ?? 0), file: name, theirs: theirs.out[name] ?? "(no file)", ours: ours.out[name] ?? "(no file)", files: of(/^p(\d+)/.exec(name)?.[1]) });
			}
			return { finds, taken: new Set(Object.keys(files).map(name => /^p\d+/.exec(name)?.[0]).filter(Boolean)).size };
		}
		const wrong = new Set([...theirs.wrong.keys(), ...ours.wrong.keys()]);
		if (wrong.size === 0) {
			finds.push({ what: "an end without a place", options: about, theirs: theirs.said.slice(0, 1500), ours: ours.said.slice(0, 1500), files: {} });
			return { finds, taken: 0 };
		}
		// Each may stop at its first problem, so only one of the two that builds all says that the other is wrong.
		for (const i of wrong) {
			if (theirs.code !== 0 && ours.code !== 0) continue;
			finds.push({ what: theirs.code === 0 ? "Bloodmoon refuses it, and roblox-ts does not" : "roblox-ts refuses it, and Bloodmoon does not", options: about, project: number(i), theirs: theirs.wrong.get(i) ?? "(taken)", ours: ours.wrong.get(i) ?? "(taken)", files: of(i) });
		}
		// Those that only one of them names while both refuse some are asked again among the rest.
		const both = [...wrong].filter(i => theirs.wrong.has(i) && ours.wrong.has(i));
		const go = theirs.code !== 0 && ours.code !== 0 && both.length > 0 ? new Set(both) : wrong;
		files = Object.fromEntries(Object.entries(files).filter(([name]) => !go.has(/^p(\d+)\//.exec(name)?.[1])));
	}
	return { finds, taken: 0 };
}
