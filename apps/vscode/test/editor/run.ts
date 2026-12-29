// npm run test:editor
//
// Downloads VS Code, opens a small project in it with the extension, and runs `tests.cjs` inside. With a display, or through
// `xvfb-run -a npm run test:editor`. Without more, the server is the one that only plays its part, `test/server.cjs`.
//   BLOODMOON=PROGRAM       the real one, by its absolute path. It needs the packages that `node tests/reference/roblox-ts/setup.mjs` installs, or PROJECT
//   PROJECT=FOLDER          a project to copy, with its node_modules, instead of the small one. Its files a.ts and b.ts are replaced
//   VSCODE_VERSION=1.91.0   another version than the newest
//   VSCODE_CACHE=FOLDER     where VS Code is kept, instead of .vscode-test
import * as fs from "node:fs";
import * as path from "node:path";
import { runTests } from "@vscode/test-electron";
import { flat, folder } from "../folders.ts";

const here = import.meta.dirname;
const { BLOODMOON, PROJECT, VSCODE_VERSION, VSCODE_CACHE } = process.env;
const ends: (() => void)[] = [];
const t = { after: (run: () => void) => void ends.push(run) } as Parameters<typeof folder>[0];

let code = 1;
try {
	const program = fs.readFileSync(BLOODMOON ?? path.join(here, "../server.cjs"));
	const root = folder(t, {
		"project/package.json": '{ "devDependencies": { "roblox-ts": "3.0.0" } }',
		"project/tsconfig.json": '{ "compilerOptions": { "strict": true, "noLib": true, "types": [] }, "include": ["*.ts"] }',
		"project/bloodmoon.json": "{}",
		"project/node_modules/roblox-ts/package.json": "{}",
	});
	const project = path.join(root, "project");
	if (BLOODMOON !== undefined) {
		const oracle = path.join(here, "../../../../tests/reference/roblox-ts");
		const options = JSON.parse(fs.readFileSync(path.join(oracle, "tsconfig.json"), "utf8")).compilerOptions;
		fs.writeFileSync(path.join(project, "tsconfig.json"), JSON.stringify({ compilerOptions: { ...options, rootDir: "." }, include: ["*.ts"] }));
		fs.copyFileSync(path.join(oracle, "default.project.json"), path.join(project, "default.project.json"));
		if (PROJECT === undefined) fs.cpSync(path.join(oracle, "node_modules/@rbxts"), path.join(project, "node_modules/@rbxts"), { recursive: true });
	}
	if (PROJECT !== undefined) fs.cpSync(PROJECT, project, { recursive: true, verbatimSymlinks: true });
	fs.writeFileSync(path.join(project, "a.ts"), "export const a = null;\n");
	fs.writeFileSync(path.join(project, "b.ts"), "export const b = 1 ;\n");
	// Installed as npm would, so that finding it is part of the test.
	for (const [name, what] of Object.entries(flat(`${process.platform}-${process.arch}`))) {
		const file = path.join(project, name);
		fs.mkdirSync(path.dirname(file), { recursive: true });
		if (typeof what === "string") fs.writeFileSync(file, what);
		else if ("program" in what) fs.writeFileSync(file, name.includes("@rofoundry") ? program : what.program, { mode: 0o755 });
	}
	const log = path.join(root, "log");
	fs.writeFileSync(log, "");
	code = await runTests({
		...(VSCODE_VERSION !== undefined && { version: VSCODE_VERSION }),
		cachePath: VSCODE_CACHE ?? path.join(here, "../../.vscode-test"),
		extensionDevelopmentPath: path.join(here, "../.."),
		extensionTestsPath: path.join(here, "tests.cjs"),
		// The path of a socket in it has to be short, so it is not in the folder of the extension.
		launchArgs: [project, "--disable-extensions", "--disable-workspace-trust", "--skip-welcome", "--skip-release-notes", `--user-data-dir=${path.join(root, "user")}`],
		extensionTestsEnv: { FAKE_LOG: log, IS_FAKE: BLOODMOON === undefined ? "1" : "" },
	});
} catch (error) {
	console.error(error);
} finally {
	for (const end of ends) end();
}
process.exit(code);
