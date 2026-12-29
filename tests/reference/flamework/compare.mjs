// node tests/reference/flamework/compare.mjs [NAME...]
// Builds every fixture of tests/fixtures/flamework, or the ones named, as a project with the real
// packages, and compares what comes out: the TypeScript Flamework leaves, its `flamework.build`
// and the Luau. `blood test` does it without the packages of Flamework, which some fixtures import.
// Needs `node tests/reference/flamework/setup.mjs` once, and a built `bloodmoon.exe`. Exits with 1 when
// something Bloodmoon made is different, or it refuses one.
import "../typescript/on-six.mjs";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { compilerOptions } from "./options.mjs";

const here = import.meta.dirname;
const golden = path.join(here, "../../fixtures/flamework");
const exe = path.join(here, "../../..", process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");
const ts = createRequire(path.join(here, "package.json"))("typescript");

const print = text => ts.createPrinter().printFile(ts.createSourceFile("a.ts", text, ts.ScriptTarget.ESNext, true));
// How a list was laid out is not part of the comparison.
const lines = text => print(text).replace(/\s+/g, " ").replace(/([[({]) | (?=[\])}])/g, "$1").replace(/,(?=[\])}])/g, "").split(/(?<=;)/);

const asked = process.argv.slice(2);
const names = fs
	.readdirSync(golden)
	.filter(f => f.endsWith(".transformed.ts"))
	.map(f => f.slice(0, -".transformed.ts".length))
	.filter(name => asked.length === 0 || asked.includes(name));

const clean = () => {
	for (const f of ["src", "out", "flamework.build"]) fs.rmSync(`${here}/${f}`, { recursive: true, force: true });
	fs.mkdirSync(`${here}/src`);
};
const differs = (have, want) => {
	const at = want.findIndex((line, i) => line !== have[i]);
	if (at < 0 && have.length === want.length) return undefined;
	return `\n  have:  ${have[at < 0 ? want.length : at]}\n  want:  ${want[at]}`;
};
let same = 0;
let different = 0;
for (const name of names) {
	const extra = `${golden}/${name}.json`;
	const options = { transform: "rbxts-transformer-flamework", salt: "bloodmoon", ...(fs.existsSync(extra) ? JSON.parse(fs.readFileSync(extra, "utf8")) : {}) };
	clean();
	fs.writeFileSync(`${here}/tsconfig.json`, JSON.stringify({ compilerOptions: { ...compilerOptions, plugins: [options] }, include: ["src"] }));
	fs.copyFileSync(`${golden}/${name}.ts`, `${here}/src/${name}.ts`);
	const done = spawnSync(exe, ["-p", here, "--writeTransformedFiles"], { cwd: here, encoding: "utf8" });
	const want = ext => fs.readFileSync(`${golden}/${name}${ext}`, "utf8");
	const have = ext => fs.readFileSync(`${here}/out/${name}${ext}`, "utf8");
	if (done.status !== 0) {
		console.log(`${name}: refused: ${done.stdout.trim().split("\n")[0].slice(0, 300)}`);
		continue;
	}
	const wrong = [
		["TypeScript", differs(lines(have(".transformed.ts")), lines(want(".transformed.ts")))],
		["flamework.build", differs(fs.readFileSync(`${here}/flamework.build`, "utf8").split("\n"), want(".build").trimEnd().split("\n"))],
		["Luau", differs(have(".luau").split("\n"), want(".luau").split("\n"))],
	].filter(w => w[1] !== undefined);
	if (wrong.length === 0) {
		same++;
		continue;
	}
	different++;
	for (const [what, how] of wrong) console.log(`${name}: other ${what}${how}`);
}
clean();
console.log(`${same} of ${names.length} the same, ${different} different`);
process.exit(same === names.length ? 0 : 1);
