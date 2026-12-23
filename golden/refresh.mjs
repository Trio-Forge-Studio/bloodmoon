// node golden/refresh.mjs [NAME...]
// Rewrites the expected files with what stock roblox-ts 3.0.0-dev-d850993 says, using oracle/.
// Run `node oracle/setup.mjs` once before. NAMEs leave the rest, and the whole projects, as they are.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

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
fs.writeFileSync(`${here}/library.txt`, `${library.map(f => f.split("/@rbxts/")[1]).join("\n")}\n`);
fs.unlinkSync(`${project}/src/empty.ts`);

const only = process.argv.slice(2);
const isSource = f => /\.tsx?$/.test(f) && (only.length === 0 || only.includes(path.parse(f).name));
const files = fs.readdirSync(here).filter(isSource);
for (const f of files) fs.copyFileSync(`${here}/${f}`, `${project}/src/${f}`);
const said = files.length > 0 ? compile() : "";
if (said.includes("error")) throw new Error(said);
for (const name of files.map(f => path.parse(f).name)) fs.copyFileSync(`${project}/out/${name}.luau`, `${here}/${name}.luau`);

// `types*.ts` holds type errors; they stop roblox-ts before its own checks run, so every
// other file must be free of them.
const refused = fs.readdirSync(`${here}/refused`).filter(isSource);
for (const f of refused) {
	const { name, ext } = path.parse(f);
	const text = fs.readFileSync(`${here}/refused/${f}`, "utf8");
	const lines = text.trimEnd().split("\n");
	const cut = lines.indexOf("// ---");
	const copy = `${project}/src/refused_${name}${ext}`;
	fs.writeFileSync(copy, `${text}\nexport {};\n`);
	const out = compile();
	fs.unlinkSync(copy);
	const found = new Map();
	for (const [, line, code, why] of out.matchAll(/^src\/\w+\.tsx?:(\d+):\d+ - error TS ?([\w-]+): (.*)$/gm)) {
		found.set(+line, (found.get(+line) ?? new Set()).add(code === "roblox-ts" ? why : `TS${code}`));
	}
	const verdicts = lines.slice(cut + 1).map((_, i) => [...(found.get(cut + 2 + i) ?? ["ok"])].join(" | "));
	if (found.size === 0 || (!name.startsWith("types") && verdicts.some(v => v.startsWith("TS")))) throw new Error(out);
	fs.writeFileSync(`${here}/refused/${name}.txt`, `${verdicts.join("\n")}\n`);
}

// The whole projects, which are built in a folder of their own.
const projects = only.length === 0 && spawnSync("node", [`${here}/projects.mjs`], { stdio: "inherit" });
if (projects && projects.status !== 0) throw new Error("golden/projects.mjs failed");
