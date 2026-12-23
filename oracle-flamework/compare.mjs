// node oracle-flamework/compare.mjs [NAME...]
// Compares the TypeScript Bloodmoon's Flamework leaves with the transformer's for every fixture
// of golden/flamework, or the ones named, over the real declarations. `blood test` does it with
// the small library, which lacks what some fixtures use.
// Needs `node oracle-flamework/setup.mjs` once, and a built `bloodmoon.exe`. Exits with 1 when
// something Bloodmoon made is different; what it refuses is only listed.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const golden = path.join(here, "../golden/flamework");
const exe = path.join(here, "..", process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");
const ts = createRequire(path.join(here, "package.json"))("typescript");

const print = text => ts.createPrinter().printFile(ts.createSourceFile("a.ts", text, ts.ScriptTarget.ESNext, true));
// How a list was laid out is not part of the comparison.
const lines = text => print(text).replace(/\s+/g, " ").replace(/([[({]) | (?=[\])}])/g, "$1").split(/(?<=;)/);

const asked = process.argv.slice(2);
const names = fs
	.readdirSync(golden)
	.filter(f => f.endsWith(".transformed.ts"))
	.map(f => f.slice(0, -".transformed.ts".length))
	.filter(name => asked.length === 0 || asked.includes(name));

fs.rmSync(`${here}/src`, { recursive: true, force: true });
fs.rmSync(`${here}/flamework.build`, { force: true });
fs.mkdirSync(`${here}/src`);
let same = 0;
let different = 0;
for (const name of names) {
	const extra = `${golden}/${name}.json`;
	const options = { transform: "rbxts-transformer-flamework", salt: "bloodmoon", ...(fs.existsSync(extra) ? JSON.parse(fs.readFileSync(extra, "utf8")) : {}) };
	fs.writeFileSync(`${here}/tsconfig.json`, JSON.stringify({ compilerOptions: { rootDir: "src", outDir: "out", plugins: [options] } }));
	const file = `${here}/src/${name}.ts`;
	fs.copyFileSync(`${golden}/${name}.ts`, file);
	const done = spawnSync(exe, ["--project", here, "--transformed", file], { encoding: "utf8" });
	if (done.status !== 0) {
		console.log(`${name}: refused: ${done.stderr.trim().split("\n")[0].replace(here, "").slice(0, 200)}`);
		continue;
	}
	const have = lines(done.stdout);
	const want = lines(fs.readFileSync(`${golden}/${name}.transformed.ts`, "utf8"));
	const at = want.findIndex((line, i) => line !== have[i]);
	if (at < 0 && have.length === want.length) {
		same++;
		continue;
	}
	different++;
	console.log(`${name}: different\n  have:  ${have[at]}\n  want:  ${want[at]}`);
}
console.log(`${same} of ${names.length} the same, ${different} different`);
process.exit(different ? 1 : 0);
