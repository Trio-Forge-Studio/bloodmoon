// NODE_OPTIONS=--require=.../oracle-7/stock.cjs node oracle-7/luau.mjs
// What roblox-ts on TypeScript 6.0.3 makes of the output fixtures, against golden/*.luau, which is what Bloodmoon is held to. It names
// each that differs and each that is refused, and fails for one that differs. Nothing in golden/ changes. `golden/refresh.mjs`, which
// writes those files, stops at the first refusal; here the refused ones are taken out, and the rest is compiled again.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const project = path.join(import.meta.dirname, "../oracle");
const golden = path.join(import.meta.dirname, "../golden");
const cli = path.join(project, "node_modules/roblox-ts/out/CLI/cli.js");
if (!fs.existsSync(cli)) throw new Error("run `node oracle/setup.mjs` first");

const isSource = f => /\.tsx?$/.test(f);
const clear = () => {
	for (const f of fs.readdirSync(`${project}/src`).filter(isSource)) fs.unlinkSync(`${project}/src/${f}`);
};
fs.mkdirSync(`${project}/src`, { recursive: true });
clear();
let files = fs.readdirSync(golden).filter(isSource);
for (const f of files) fs.copyFileSync(`${golden}/${f}`, `${project}/src/${f}`);

const refused = [];
for (;;) {
	const done = spawnSync("node", [cli], { cwd: project, encoding: "utf8" });
	if (done.status === 0) break;
	const said = (done.stdout + done.stderr).replace(/\x1b\[[0-9;]*m/g, "");
	const bad = new Set([...said.matchAll(/^src\/(\S+?):\d+:\d+ - error/gm)].map(m => m[1]).filter(f => files.includes(f)));
	if (bad.size === 0) throw new Error(said);
	console.log(said.split("\n").filter(line => / - error /.test(line)).join("\n"));
	for (const f of bad) fs.unlinkSync(`${project}/src/${f}`);
	refused.push(...bad);
	files = files.filter(f => !bad.has(f));
}
const differ = files.map(f => path.parse(f).name).filter(name => fs.readFileSync(`${project}/out/${name}.luau`, "utf8") !== fs.readFileSync(`${golden}/${name}.luau`, "utf8"));
clear();
for (const name of differ) console.log(`differs: ${name}`);
console.log(`${files.length - differ.length} the same, ${differ.length} differ, ${refused.length} refused: ${refused.join(" ")}`);
process.exitCode = differ.length > 0 ? 1 : 0;
