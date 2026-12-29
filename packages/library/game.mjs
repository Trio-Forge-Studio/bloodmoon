// Makes a small game of the fixtures `tests/fixtures/kit/NAME.ts`, or `NAME.tsx`, with the compiler `exe`, in a folder of its own:
// their Luau is in `out`, and what the game gets of our own library in `include/bloodmoon`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { declarations, root } from "./folders.mjs";

const golden = path.join(root, "tests/fixtures/kit");

export function game(exe, only) {
	const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-kit-")));
	const put = (name, text) => {
		fs.mkdirSync(path.dirname(path.join(temp, name)), { recursive: true });
		fs.writeFileSync(path.join(temp, name), text);
	};
	const version = /VERSION: str = "([^"]+)"/.exec(fs.readFileSync(path.join(root, "packages/library/src/cut.blood"), "utf8"))[1];
	put("package.json", '{ "name": "game", "version": "1.2.3" }');
	// What a fixture reads of `.env`.
	const env = fs.readdirSync(golden).filter(f => f.endsWith(".env"));
	put(".env", env.map(f => fs.readFileSync(path.join(golden, f), "utf8")).join(""));
	put("default.project.json", '{ "name": "game", "tree": { "$className": "DataModel", "ReplicatedStorage": { "rbxts_include": { "$path": "include" }, "TS": { "$path": "out" } } } }');
	const options = { allowSyntheticDefaultImports: true, module: "commonjs", moduleResolution: "Node", noLib: true, jsx: "react-jsx", jsxImportSource: "bloodmoon/ui", moduleDetection: "force", strict: true, target: "ESNext", typeRoots: ["node_modules/@rbxts"], rootDir: "src", outDir: "out" };
	put("tsconfig.json", JSON.stringify({ compilerOptions: options }));
	put("node_modules/bloodmoon/package.json", JSON.stringify({ name: "bloodmoon", version }));
	for (const { name, file } of declarations()) put(`node_modules/bloodmoon/${name}`, fs.readFileSync(file));
	fs.mkdirSync(path.join(temp, "node_modules/@rbxts"), { recursive: true });
	for (const name of ["types", "compiler-types"]) fs.symlinkSync(path.join(root, "tests/reference/roblox-ts/node_modules/@rbxts", name), path.join(temp, "node_modules/@rbxts", name), "junction");
	const files = fs.readdirSync(golden).filter(f => /\.tsx?$/.test(f) && (only.length === 0 || only.includes(path.parse(f).name)));
	for (const f of files) put(`src/${f}`, fs.readFileSync(path.join(golden, f)));
	const { status, stdout, stderr, error } = spawnSync(path.resolve(exe), ["-p", temp], { encoding: "utf8" });
	if (error) throw error;
	process.stdout.write(`${stdout}${stderr}`);
	return { temp, names: files.map(f => path.parse(f).name), status: status ?? 1 };
}
