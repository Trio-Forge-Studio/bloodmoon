// node golden/refresh.mjs [NAME...]
// node golden/refresh.mjs --luau          only the Luau of the fixtures, golden/*.luau, and golden/library.txt
// Rewrites the expected files with what the judge says (`oracle-7/judge.mjs`): the errors of TypeScript 7.1.2, and the Luau, the
// `.d.ts` files and the refusals of stock roblox-ts 3.0.0-dev-d850993 on TypeScript 6.0.3 with the order of 7.1.2.
// Run `node oracle/setup.mjs` and `node oracle-7/setup.mjs` once before. NAMEs leave the rest, and the whole projects, as they are.
// A fixture that is refused keeps the Luau it had, and is told at the end, which then is 1.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { errors, onSix, verdicts } from "../oracle-7/judge.mjs";

const project = path.join(import.meta.dirname, "../oracle");
const here = import.meta.dirname;
const src = path.join(project, "src");
const cli = path.join(project, "node_modules/roblox-ts/out/CLI/cli.js");
if (!fs.existsSync(cli)) throw new Error("run `node oracle/setup.mjs` first");
const luau = process.argv.includes("--luau");
const only = process.argv.slice(2).filter(a => a !== "--luau");
const isSource = f => /(?<!\.d)\.tsx?$/.test(f) && (only.length === 0 || only.includes(path.parse(f).name));

// The declaration files of the packages alone, in TypeScript's order. This process has 6.0.3 for `typescript` too.
const require = createRequire(path.join(project, "node_modules/roblox-ts/package.json"));
require(path.join(here, "../oracle-7/stock.cjs"));
const ts = require("typescript");
fs.rmSync(src, { recursive: true, force: true });
fs.mkdirSync(src, { recursive: true });
fs.writeFileSync(`${src}/empty.ts`, "");
const config = ts.getParsedCommandLineOfConfigFile(`${project}/tsconfig.json`, {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: d => { throw new Error(d.messageText); } });
const library = ts.createProgram(config.fileNames, config.options).getSourceFiles().map(f => f.fileName).filter(f => f.includes("/@rbxts/"));
fs.writeFileSync(`${here}/library.txt`, `${library.map(f => f.split("/@rbxts/")[1]).join("\n")}\n`);
fs.unlinkSync(`${src}/empty.ts`);

// The fixtures, which are one project.
const fixtures = fs.readdirSync(here).filter(isSource);
const refused = [];
if (fixtures.length > 0) {
	const said = await errors(Object.fromEntries(fixtures.map(f => [f, fs.readFileSync(`${here}/${f}`, "utf8")])));
	const taken = fixtures.filter(f => said[f].length === 0);
	for (const f of fixtures) for (const e of said[f]) refused.push(`${f}: at ${e.start} ${e.code} ${e.text}`);
	for (const f of taken) {
		fs.copyFileSync(`${here}/${f}`, `${src}/${f}`);
		fs.rmSync(`${project}/out/${path.parse(f).name}.luau`, { force: true });
	}
	const run = onSix([cli], { seven: Object.fromEntries(taken.map(f => [`src/${f}`, []])) });
	for (const { name } of taken.map(f => path.parse(f))) {
		const made = `${project}/out/${name}.luau`;
		if (!fs.existsSync(made)) throw new Error(`stock roblox-ts wrote no ${name}.luau: ${run.stdout}${run.stderr}`);
		fs.copyFileSync(made, `${here}/${name}.luau`);
	}
	fs.rmSync(src, { recursive: true, force: true });
}

// The format is described in golden_tests.blood.
const texts = {};
const cases = {};
for (const f of luau ? [] : fs.readdirSync(`${here}/refused`).filter(isSource)) {
	const { name, ext } = path.parse(f);
	const text = fs.readFileSync(`${here}/refused/${f}`, "utf8");
	const cut = text.indexOf("// ---\n");
	const shared = text.slice(0, cut);
	cases[name] = text.slice(cut + 7).trimEnd().split("\n").map((line, i) => {
		const id = `${name}_${i}${ext}`;
		texts[id] = `${shared}${line.replace(/ \/\/ (missed|differs|wording|unanswered): .*$/, "").replaceAll("⏎", "\n")}\n`;
		return { id, from: shared.length, mark: / \/\/ (missed|differs|wording|unanswered): /.exec(line)?.[1] };
	});
}
const answers = await verdicts(texts);
const unmarked = [];
for (const name in cases) {
	const file = `${here}/refused/${name}.txt`;
	const before = fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n") : [];
	const lines = cases[name].map(({ id, from, mark }, i) => {
		// Where 7.1.2 stops, the answer of 5.9.3 stays, and the case says so, or says already how Bloodmoon differs from that.
		const stopped = answers[id].find(e => e.code === "stopped");
		if (stopped && !mark) unmarked.push(`${name} ${i + 1}: ${stopped.text}`);
		if (!stopped && mark === "unanswered") unmarked.push(`${name} ${i + 1}: it has an answer now, so take \`// unanswered\` out`);
		if (stopped) return before[i] ?? "";
		const found = answers[id].map(({ start, length, code, text }) => {
			// roblox-ts itself crashes on it.
			if (code === "crash") return `${code} ${text}`;
			if (start < from) throw new Error(`the declarations of ${name}.ts are refused: ${text}`);
			return `${start - from + 1}+${length} ${code} ${text.replaceAll("\n", "\\n")}`;
		});
		return found.join("\t") || "ok";
	});
	fs.writeFileSync(file, `${lines.join("\n")}\n`);
}

// The declarations TypeScript writes, and their source maps. Then the whole projects, which are built in a folder of their own.
for (const [script, ...args] of only.length === 0 && !luau ? [["oracle/declarations.mjs", "--write"], ["oracle/maps.mjs", "--write"], ["golden/projects.mjs"]] : []) {
	const written = spawnSync(process.execPath, [path.join(here, "..", script), ...args], { stdio: "inherit" });
	if (written.status !== 0) throw new Error(`${script} failed`);
}

if (unmarked.length > 0) {
	console.error(`Cases of golden/refused on which TypeScript 7.1.2 stops need \`// unanswered: why\` at their end:\n${unmarked.join("\n")}`);
	process.exitCode = 1;
}
if (refused.length > 0) {
	console.error(`TypeScript 7.1.2 refuses these fixtures:\n${refused.join("\n")}`);
	process.exitCode = 1;
}
