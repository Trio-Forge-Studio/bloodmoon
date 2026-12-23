// node oracle-flamework/refresh.mjs [NAME...]
// Rewrites the expected files of golden/flamework with what stock roblox-ts 3.0.0-dev-d850993 and
// Flamework's transformer 1.3.2 make of each fixture, or of the ones named.
// Run `node oracle-flamework/setup.mjs` once before.
//
// NAME.ts is the fixture, and NAME.json, when there is one, its transformer options. From
// them come NAME.transformed.ts, the TypeScript the transformer hands to roblox-ts,
// NAME.luau, and NAME.build, its `flamework.build`. A fixture that is refused gets NAME.txt
// instead. Each is compiled alone: identifiers are numbered across a whole program.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = import.meta.dirname;
const golden = path.join(here, "../golden/flamework");
const cli = path.join(here, "node_modules/roblox-ts/out/CLI/cli.js");
if (!fs.existsSync(cli)) throw new Error("run `node oracle-flamework/setup.mjs` first");

const compilerOptions = {
	allowSyntheticDefaultImports: true,
	downlevelIteration: true,
	module: "commonjs",
	moduleResolution: "Node",
	noLib: true,
	resolveJsonModule: true,
	experimentalDecorators: true,
	forceConsistentCasingInFileNames: true,
	moduleDetection: "force",
	strict: true,
	target: "ESNext",
	typeRoots: ["node_modules/@rbxts", "node_modules/@flamework"],
	rootDir: "src",
	outDir: "out",
};
// The default salt is random.
const defaults = { transform: "rbxts-transformer-flamework", salt: "bloodmoon" };

const put = (file, text) => (text === undefined ? fs.rmSync(file, { force: true }) : fs.writeFileSync(file, text));
const read = file => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : undefined);

const asked = process.argv.slice(2);
const names = fs
	.readdirSync(golden)
	.filter(f => f.endsWith(".ts") && !f.endsWith(".transformed.ts"))
	.map(f => f.slice(0, -3))
	.filter(name => asked.length === 0 || asked.includes(name));

for (const name of names) {
	for (const dir of ["src", "out"]) fs.rmSync(`${here}/${dir}`, { recursive: true, force: true });
	fs.rmSync(`${here}/flamework.build`, { force: true });
	fs.mkdirSync(`${here}/src`);
	fs.copyFileSync(`${golden}/${name}.ts`, `${here}/src/${name}.ts`);
	const options = { ...defaults, ...JSON.parse(read(`${golden}/${name}.json`) ?? "{}") };
	const config = { compilerOptions: { ...compilerOptions, plugins: [options] }, include: ["src"] };
	fs.writeFileSync(`${here}/tsconfig.json`, JSON.stringify(config, undefined, "\t"));

	const done = spawnSync("node", [cli, "--writeTransformedFiles"], { cwd: here, encoding: "utf8" });
	const said = (done.stdout + done.stderr).replace(/\x1b\[[0-9;]*m/g, "");
	const refused = [...said.matchAll(/^src\/\w+\.ts:(\d+):\d+ - error TS ?([^:]+): (.*)$/gm)];
	if (done.status !== 0 && refused.length === 0) throw new Error(`${name}: ${said}`);
	const made = refused.length === 0;
	put(`${golden}/${name}.txt`, made ? undefined : refused.map(([, line, code, why]) => `${line}: ${code}: ${why}\n`).join(""));
	put(`${golden}/${name}.transformed.ts`, made ? read(`${here}/out/${name}.transformed.ts`) : undefined);
	put(`${golden}/${name}.luau`, made ? read(`${here}/out/${name}.luau`) : undefined);
	put(`${golden}/${name}.build`, made ? `${read(`${here}/flamework.build`)}\n` : undefined);
	console.log(`${name}: ${made ? "compiled" : "refused"}`);
}
