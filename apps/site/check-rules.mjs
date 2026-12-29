// node apps/site/check-rules.mjs PROGRAM
//
// Lints the examples of the page with all rules: each rule has to report its bad code and to accept its good code.
// PROGRAM is a `bloodmoon`. The packages come from npm, into a folder that is deleted at the end.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { rules } from "./src/lib/rules.mjs";

const program = process.argv[2] && path.resolve(process.argv[2]);
if (!program) {
	console.error("usage: node apps/site/check-rules.mjs PROGRAM");
	process.exit(2);
}
const all = rules(path.resolve(import.meta.dirname, "../..")).rules;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-rules-"));
const write = (file, text) => {
	fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
	fs.writeFileSync(path.join(dir, file), text);
};
const run = (command, words) => spawnSync(command, words, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 28, shell: command === "npm" && process.platform === "win32" });
try {
	write("package.json", JSON.stringify({ name: "rules", private: true, devDependencies: { "@rbxts/compiler-types": "3.0.0-types.0", "@rbxts/types": "1.0.965", typescript: "5.9.3" } }));
	const npm = run("npm", ["install", "--silent", "--no-audit", "--no-fund", "--ignore-scripts"]);
	assert.equal(npm.status, 0, npm.stderr);
	write("tsconfig.json", JSON.stringify({ compilerOptions: { rootDir: "src", outDir: "out", strict: true, noLib: true, typeRoots: ["node_modules/@rbxts"], target: "ESNext", module: "commonjs", moduleDetection: "force", moduleResolution: "Node", allowSyntheticDefaultImports: true }, include: ["src"] }));
	const levels = Object.fromEntries(all.map((r) => [r.name, r.options ? ["error", ...[r.options].flat()] : "error"]));
	write("bloodmoon.json", JSON.stringify({ lint: { recommended: false, reportUnusedDisableDirectives: "off", rules: levels } }));
	for (const name of ["pet", "a", "b"]) write(`src/${name}/index.d.ts`, "export class Pet {}\nexport const pet: number, a: number, b: number;\n");
	// In what every player gets, only a script is known to run at the start.
	const main = (r) => (r.home === "StarterPlayer" ? "main.client.ts" : "main.ts");
	// What the types of a game list their children under.
	write("src/children.d.ts", "declare const CHILDREN: unique symbol;\n");
	all.forEach((r, i) => {
		for (const kind of ["bad", "good"]) {
			for (const name of ["pet", "a", "b"]) write(`src/${i}/${kind}/${name}.d.ts`, "export class Pet {}\nexport const pet: number, a: number, b: number;\n");
			// A `/// <reference … />` only counts at the top.
			write(`src/${i}/${kind}/${main(r)}`, /^\/\/\/|^import|^export \{/.test(r[kind]) ? `${r[kind]}\n${r.setup ?? ""}\n` : `${r.setup ?? ""}\n${r[kind]}\n`);
		}
	});
	// Only the examples with a home have a place in the game.
	const game = { $className: "DataModel" };
	all.forEach((r, i) => {
		if (!r.home) return;
		let at = game;
		for (const name of r.home.split("/")) at = at[name] ??= {};
		for (const kind of ["bad", "good"]) at[`${kind}${i}`] = { $path: `out/${i}/${kind}` };
	});
	write("default.project.json", JSON.stringify({ name: "rules", tree: game }));
	const done = run(program, ["lint", "--json"]);
	assert.ok(done.status === 1, `bloodmoon lint ended with ${done.status}: ${done.stderr}${done.stdout.slice(0, 2000)}`);
	const found = JSON.parse(done.stdout);
	const wrong = [];
	all.forEach((r, i) => {
		const of = (kind) => found.filter((f) => f.path.replaceAll("\\", "/") === `src/${i}/${kind}/${main(r)}`);
		const here = (kind) => of(kind).filter((f) => f.code === r.name);
		if (here("bad").length === 0) wrong.push(`${r.name} does not report its bad code: ${of("bad").map((f) => f.message).join("; ")}`);
		for (const f of here("good")) wrong.push(`${r.name} reports its good code: ${f.message}`);
		for (const kind of ["bad", "good"]) for (const f of of(kind)) if (!f.code || /^TS|^\d/.test(f.code)) wrong.push(`${r.name}, ${kind}: ${JSON.stringify(f)}`);
	});
	assert.deepEqual(wrong, []);
	console.log(`rules: the examples of ${all.length} rules are right`);
} finally {
	fs.rmSync(dir, { recursive: true, force: true });
}
