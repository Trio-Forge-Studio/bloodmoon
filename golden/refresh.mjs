// node golden/refresh.mjs [NAME...]
// node golden/refresh.mjs --check    only whether the Luau of the fixtures is stock's, where `ours.txt` does not say otherwise
// Rewrites the expected files with what stock roblox-ts 3.0.0-dev-d850993 says, using oracle/.
// Run `node oracle/setup.mjs` once before. NAMEs leave the rest, and the whole projects, as they are.
// A fixture that `ours.txt` lists gets the Luau of Bloodmoon, from `$BLOODMOON` or the build at the top of the
// checkout, and stock's goes to `stock/NAME.luau`.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import "../oracle/guesses.mjs";
import { diagnose } from "../oracle/diagnose.mjs";
import { check, keep } from "./ours.mjs";

const project = path.join(import.meta.dirname, "../oracle");
const here = import.meta.dirname;
const cli = path.join(project, "node_modules/roblox-ts/out/CLI/cli.js");
if (!fs.existsSync(cli)) throw new Error("run `node oracle/setup.mjs` first");
const compile = () => {
	const done = spawnSync("node", [cli], { cwd: project, encoding: "utf8" });
	return (done.stdout + done.stderr).replace(/\x1b\[[0-9;]*m/g, "");
};

fs.mkdirSync(`${project}/src`, { recursive: true });
for (const f of fs.readdirSync(`${project}/src`)) if (/\.tsx?$/.test(f)) fs.unlinkSync(`${project}/src/${f}`);

// The declaration files of the packages alone, in TypeScript's order.
const ts = createRequire(path.join(project, "node_modules/roblox-ts/package.json"))("typescript");
fs.writeFileSync(`${project}/src/empty.ts`, "");
const config = ts.getParsedCommandLineOfConfigFile(`${project}/tsconfig.json`, {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: d => { throw new Error(d.messageText); } });
const library = ts.createProgram(config.fileNames, config.options).getSourceFiles().map(f => f.fileName).filter(f => f.includes("/@rbxts/"));
if (!process.argv.includes("--check")) fs.writeFileSync(`${here}/library.txt`, `${library.map(f => f.split("/@rbxts/")[1]).join("\n")}\n`);
fs.unlinkSync(`${project}/src/empty.ts`);

const only = process.argv.slice(2).filter(a => a !== "--check");
const isSource = f => /\.tsx?$/.test(f) && (only.length === 0 || only.includes(path.parse(f).name));
const files = fs.readdirSync(here).filter(isSource);
for (const f of files) fs.copyFileSync(`${here}/${f}`, `${project}/src/${f}`);
const said = files.length > 0 ? compile() : "";
if (said.includes("error")) throw new Error(said);
const stock = name => `${project}/out/${name}.luau`;
if (process.argv.includes("--check")) check(files, stock);
for (const f of files) keep(f, stock(path.parse(f).name));

// The format is described in golden_tests.blood.
const texts = {};
const cases = {};
for (const f of fs.readdirSync(`${here}/refused`).filter(isSource)) {
	const { name, ext } = path.parse(f);
	const text = fs.readFileSync(`${here}/refused/${f}`, "utf8");
	const cut = text.indexOf("// ---\n");
	const shared = text.slice(0, cut);
	cases[name] = text.slice(cut + 7).trimEnd().split("\n").map((line, i) => {
		const id = `${name}_${i}${ext}`;
		texts[id] = `${shared}${line.replace(/ \/\/ (missed|differs|wording): .*$/, "").replaceAll("⏎", "\n")}\n`;
		return { id, from: shared.length };
	});
}
// roblox-ts takes minutes for all of them, so what it said is kept for as long as it holds.
const kept = `${project}/node_modules/.cache/refused.json`;
const reader = fs.readFileSync(`${project}/diagnose.mjs`, "utf8") + fs.readFileSync(`${project}/package.json`, "utf8");
const key = id => createHash("sha1").update(`${reader}\0${path.extname(id)}\0${texts[id]}`).digest("hex");
const known = fs.existsSync(kept) ? JSON.parse(fs.readFileSync(kept, "utf8")) : {};
// Names that were not found when a guess at them was still counted for all files together.
if (!known.guesses) {
	for (const k in known) if (known[k].some(d => ["TS2304", "TS2311", "TS2503", "TS2580", "TS2581", "TS2582", "TS2583", "TS2584", "TS2867", "TS2868", "TS18004"].includes(d.code))) delete known[k];
	known.guesses = [true];
}
const fresh = Object.keys(texts).filter(id => !known[key(id)]);
const asked = fresh.length > 0 ? diagnose(Object.fromEntries(fresh.map(id => [id, texts[id]]))) : {};
for (const id of fresh) known[key(id)] = asked[id];
fs.mkdirSync(path.dirname(kept), { recursive: true });
fs.writeFileSync(kept, JSON.stringify(known));
const verdicts = Object.fromEntries(Object.keys(texts).map(id => [id, known[key(id)]]));
for (const name in cases) {
	const lines = cases[name].map(({ id, from }) => {
		const found = verdicts[id].map(({ start, length, code, text }) => {
			if (code === "crash") return `${code} ${text}`;
			if (start < from) throw new Error(`the declarations of ${name}.ts are refused: ${text}`);
			return `${start - from + 1}+${length} ${code} ${text.replaceAll("\n", "\\n")}`;
		});
		return found.join("\t") || "ok";
	});
	fs.writeFileSync(`${here}/refused/${name}.txt`, `${lines.join("\n")}\n`);
}

// The declarations TypeScript writes, and their source maps.
for (const script of only.length === 0 ? ["declarations", "maps"] : []) {
	const written = spawnSync("node", [`${here}/../oracle/${script}.mjs`, "--write"], { stdio: "inherit" });
	if (written.status !== 0) throw new Error(`oracle/${script}.mjs failed`);
}

// The whole projects, which are built in a folder of their own.
const projects = only.length === 0 && spawnSync("node", [`${here}/projects.mjs`], { stdio: "inherit" });
if (projects && projects.status !== 0) throw new Error("golden/projects.mjs failed");
