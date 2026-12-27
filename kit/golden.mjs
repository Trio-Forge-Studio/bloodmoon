// node kit/golden.mjs EXE [NAME...]
// Writes `golden/kit/NAME.luau` anew: what EXE makes of each `golden/kit/NAME.ts` in a small game. Read the
// difference afterwards, as nothing else says that this Luau is right. `blood test` compares with these files.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const [exe, ...only] = process.argv.slice(2);
if (!exe) throw new Error("name the compiler to run");
const root = path.join(import.meta.dirname, "..");
const golden = path.join(root, "golden/kit");
const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-kit-")));
const put = (name, text) => {
	fs.mkdirSync(path.dirname(path.join(temp, name)), { recursive: true });
	fs.writeFileSync(path.join(temp, name), text);
};
const version = /VERSION: str = "([^"]+)"/.exec(fs.readFileSync(path.join(root, "kit/cut.blood"), "utf8"))[1];
put("package.json", '{ "name": "game" }');
put("default.project.json", '{ "name": "game", "tree": { "$className": "DataModel", "ReplicatedStorage": { "rbxts_include": { "$path": "include" }, "TS": { "$path": "out" } } } }');
const options = { allowSyntheticDefaultImports: true, module: "commonjs", moduleResolution: "Node", noLib: true, moduleDetection: "force", strict: true, target: "ESNext", typeRoots: ["node_modules/@rbxts"], rootDir: "src", outDir: "out" };
put("tsconfig.json", JSON.stringify({ compilerOptions: options }));
put("node_modules/bloodmoon/package.json", JSON.stringify({ name: "bloodmoon", version }));
for (const f of fs.readdirSync(path.join(root, "kit"), { recursive: true })) if (f.endsWith(".d.ts")) put(`node_modules/bloodmoon/${f}`, fs.readFileSync(path.join(root, "kit", f)));
fs.mkdirSync(path.join(temp, "node_modules/@rbxts"), { recursive: true });
for (const name of ["types", "compiler-types"]) fs.symlinkSync(path.join(root, "oracle/node_modules/@rbxts", name), path.join(temp, "node_modules/@rbxts", name), "junction");
const names = fs.readdirSync(golden).filter(f => f.endsWith(".ts")).map(f => f.slice(0, -3)).filter(n => only.length === 0 || only.includes(n));
for (const name of names) put(`src/${name}.ts`, fs.readFileSync(path.join(golden, `${name}.ts`)));
const { status, stdout, stderr, error } = spawnSync(path.resolve(exe), ["-p", temp], { encoding: "utf8" });
if (error) throw error;
process.stdout.write(`${stdout}${stderr}`);
if (status === 0) for (const name of names) fs.copyFileSync(path.join(temp, `out/${name}.luau`), path.join(golden, `${name}.luau`));
fs.rmSync(temp, { recursive: true });
process.exitCode = status ?? 1;
