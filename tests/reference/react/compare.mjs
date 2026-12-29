// node tests/reference/react/compare.mjs [TEXT]
// Compiles tests/fixtures/react with stock roblox-ts, to which TypeScript 7.1.2 says the errors, and with Bloodmoon, against the real @rbxts/react,
// and compares: the Luau of each program there, and what is wrong with each case of
// `refused.tsx`, which are written as in tests/fixtures/refused. A program that is not the same yet says
// why in its first line, `// differs: why`. With TEXT, only the programs and cases that contain it. Needs `node tests/reference/react/setup.mjs` once, and a built `bloodmoon.exe`.
// Exits with 1 when something differs that is not marked.
import "../typescript/on-six.mjs";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { forStock, ofProject } from "../typescript/judge.mjs";
import { asStock, stockCode } from "../../scripts/stock-words.mjs";

const here = import.meta.dirname;
const golden = path.join(here, "../../fixtures/react");
const exe = path.join(here, "../../..", process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");
const cli = path.join(here, "node_modules/roblox-ts/out/CLI/cli.js");
if (!fs.existsSync(cli)) throw new Error("run `node tests/reference/react/setup.mjs` first");
const only = process.argv[2] ?? "";

const clean = dir => fs.rmSync(`${here}/${dir}`, { recursive: true, force: true });
const read = file => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : undefined);

/** Writes `files` as the project's sources, and answers what each compiler says and makes. */
const compile = async files => {
	clean("src");
	fs.mkdirSync(`${here}/src`);
	for (const name in files) fs.writeFileSync(`${here}/src/${name}.tsx`, files[name]);
	const env = { ...process.env };
	if (globalThis.stockOnSix !== "five") {
		const config = path.join(here, "tsconfig.json");
		env.SEVEN = path.join(here, "seven.json");
		fs.writeFileSync(env.SEVEN, forStock(config, await ofProject(config)));
	}
	return [["node", [cli]], [exe, ["build", "-p", here]]].map(([command, args]) => {
		clean("out");
		const start = Date.now();
		const done = spawnSync(command, args, { cwd: here, encoding: "utf8", maxBuffer: 1 << 28, env });
		if (done.error) throw done.error;
		const said = (done.stdout + done.stderr).replace(/\x1b\[[0-9;]*m/g, "").replaceAll("\r", "");
		const problems = {};
		// `src/a.tsx:1:2 - error TS1: ...` and `.../src/a.tsx:1:2: error TS1: ...`. The lines
		// that say why follow the first at once.
		for (const [, name, place, text] of said.matchAll(/src[/\\](\w+)\.tsx:(\d+:\d+)(?: -|:) error (.*(?:\n +\S.*)*)/g)) {
			const [, code, why] = /^(TS roblox-ts|\w+): ([^]*)$/.exec(text.replace(/\n +/g, " "));
			(problems[name] ??= []).push(`${place} ${stockCode(code.replace("TS roblox-ts", "roblox-ts"), why)}: ${asStock(why)}`);
		}
		if (done.status !== 0 && Object.keys(problems).length === 0) throw new Error(said.slice(0, 4000));
		const made = Object.fromEntries(Object.keys(files).map(name => [name, read(`${here}/out/${name}.luau`)]));
		return { problems, made, seconds: (Date.now() - start) / 1000 };
	});
};

let wrong = 0;
const programs = {};
const marked = {};
for (const f of fs.readdirSync(golden).filter(f => f.endsWith(".tsx") && f !== "refused.tsx")) {
	const text = fs.readFileSync(`${golden}/${f}`, "utf8");
	if (text.includes(only)) (text.startsWith("// differs: ") ? marked : programs)[path.parse(f).name] = text;
}
// One refused file leaves a project without output, so each marked program is one of its own.
for (const files of [programs, ...Object.entries(marked).map(([name, text]) => ({ [name]: text }))]) {
	if (Object.keys(files).length === 0) continue;
	const [stock, ours] = await compile(files);
	if (Object.keys(stock.problems).length > 0) throw new Error(`roblox-ts refuses ${JSON.stringify(stock.problems, undefined, 2)}`);
	for (const name in files) {
		const same = ours.made[name] === stock.made[name] && !ours.problems[name];
		if (same !== (name in marked)) continue;
		wrong++;
		if (same) {
			console.log(`the same now, take its mark away: ${name}.tsx`);
			continue;
		}
		const want = stock.made[name].split("\n");
		const have = (ours.made[name] ?? "").split("\n");
		const at = want.findIndex((line, i) => line !== have[i]);
		console.log(`${name}.tsx: ${ours.problems[name]?.join("\n  ") ?? `line ${at + 1}\n  want: ${want[at]}\n  have: ${have[at]}`}`);
	}
	console.log(`${Object.keys(files).join(", ")}, in ${stock.seconds} s and ${ours.seconds} s`);
}

const [top, listed] = fs.readFileSync(`${golden}/refused.tsx`, "utf8").split("// ---\n");
const cases = listed.trimEnd().split("\n").filter(line => line.includes(only)).map(line => {
	const [, code, mark] = line.match(/^(.*?)(?: \/\/ (?:differs|wording): (.*))?$/);
	return { code, mark };
});
if (cases.length > 0) {
	const [stock, ours] = await compile(Object.fromEntries(cases.map(({ code }, i) => [`c${i}`, `${top}${code.replaceAll("⏎", "\n")}\n`])));
	cases.forEach(({ code, mark }, i) => {
		const want = (stock.problems[`c${i}`] ?? ["ok"]).join("\n         ");
		const have = (ours.problems[`c${i}`] ?? ["ok"]).join("\n         ");
		if ((want === have) === (mark === undefined)) return;
		wrong++;
		console.log(want === have ? `the same now, take its mark away: ${code}` : `${code}\n  stock: ${want}\n  ours:  ${have}`);
	});
	console.log(`${cases.length} cases, ${cases.filter(c => c.mark).length} of them marked, in ${stock.seconds} s and ${ours.seconds} s`);
}
clean("src");
clean("out");
clean("seven.json");
process.exit(wrong ? 1 : 0);
