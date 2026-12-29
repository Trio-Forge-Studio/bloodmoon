import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import { test } from "node:test";
import { type Found, findProgram, type Search, type System } from "../src/program.ts";
import { flat, folder, LAUNCHER, linked, native, within } from "./folders.ts";

const LINUX: System = { platform: "linux", arch: "x64", path: "" };
const find = (search: Partial<Search>): Found => findProgram({ setting: "", base: undefined, starts: [], system: LINUX, ...search });
const PACKAGE = "@rofoundry/bloodmoon-linux-x64";
// Windows does not tell programs from other files, nor has it links for everybody.
const posix = { skip: process.platform === "win32" };

test("npm, Yarn and Bun: from the folder and from a file deep in it", t => {
	const root = folder(t, { ...flat("linux-x64"), "src/client/ui/a.ts": "" });
	const program = { path: path.join(root, "node_modules", PACKAGE, "bloodmoon"), from: "project", version: "0.9.0" };
	assert.deepEqual(find({ starts: [root] }), { program });
	assert.deepEqual(find({ starts: [path.join(root, "src/client/ui")] }), { program });
});

test("npm, when the package of the system is inside the other", t => {
	const root = folder(t, { ...within("node_modules/bloodmoon", LAUNCHER), ...within(`node_modules/bloodmoon/node_modules/${PACKAGE}`, native("linux-x64")) });
	assert.equal(find({ starts: [root] }).program?.path, path.join(root, "node_modules/bloodmoon/node_modules", PACKAGE, "bloodmoon"));
});

test("pnpm, and Yarn with its links", posix, t => {
	const root = folder(t, linked("linux-x64"));
	const { program } = find({ starts: [root] });
	assert.equal(program?.path, path.join(root, "node_modules/.pnpm/bloodmoon@0.9.0/node_modules", PACKAGE, "bloodmoon"));
	assert.equal(program?.version, "0.9.0");
});

test("a workspace: in the package's own node_modules before that of the top", t => {
	const root = folder(t, { ...flat("linux-x64"), ...within("packages/game", flat("linux-x64")), "packages/lobby/a.ts": "" });
	assert.equal(find({ starts: [path.join(root, "packages/game")] }).program?.path, path.join(root, "packages/game/node_modules", PACKAGE, "bloodmoon"));
	assert.equal(find({ starts: [path.join(root, "packages/lobby")] }).program?.path, path.join(root, "node_modules", PACKAGE, "bloodmoon"));
});

test("a folder of the window comes before that of the file, when it has one", t => {
	const root = folder(t, { ...within("a", flat("linux-x64")), ...within("b", flat("linux-x64")), "c/a.ts": "" });
	assert.equal(find({ starts: [path.join(root, "a"), path.join(root, "b")] }).program?.path, path.join(root, "a/node_modules", PACKAGE, "bloodmoon"));
	assert.equal(find({ starts: [path.join(root, "c"), path.join(root, "b")] }).program?.path, path.join(root, "b/node_modules", PACKAGE, "bloodmoon"));
});

test("Windows and macOS, also when VS Code and Node are for another processor", t => {
	const root = folder(t, { ...within("windows", flat("win32-x64")), ...within("mac", flat("darwin-arm64")) });
	const windows = path.join(root, "windows/node_modules/@rofoundry/bloodmoon-win32-x64/bloodmoon.exe");
	const mac = path.join(root, "mac/node_modules/@rofoundry/bloodmoon-darwin-arm64/bloodmoon");
	for (const arch of ["x64", "arm64"]) {
		assert.equal(find({ starts: [path.join(root, "windows")], system: { platform: "win32", arch, path: "" } }).program?.path, windows);
		assert.equal(find({ starts: [path.join(root, "mac")], system: { platform: "darwin", arch, path: "" } }).program?.path, mac);
	}
});

test("a package without its program says what is wrong", t => {
	const root = folder(t, within("node_modules/bloodmoon", LAUNCHER));
	assert.match(find({ starts: [root] }).problem ?? "", /its package @rofoundry\/bloodmoon-linux-x64 is missing/);
	assert.match(find({ starts: [root], system: { platform: "freebsd", arch: "x64", path: "" } }).problem ?? "", /no Bloodmoon for this system, freebsd-x64/);
});

test("the PATH comes last, and only its whole folders count", posix, t => {
	const root = folder(t, { ...within("project", flat("linux-x64")), ...within("bin", native("linux-x64")), "plain/bloodmoon": "no program", "empty/a.ts": "" });
	const system = { ...LINUX, path: `.::${root}/missing:${root}/plain:${root}/bin` };
	assert.equal(find({ starts: [path.join(root, "project")], system }).program?.from, "project");
	assert.deepEqual(find({ starts: [path.join(root, "empty")], system }).program, { path: path.join(root, "bin/bloodmoon"), from: "PATH", version: "0.9.0" });
	assert.deepEqual(find({ starts: [path.join(root, "empty")] }), {});
});

test("what npm installs for the whole machine is found behind its launcher", posix, t => {
	const root = folder(t, {
		...within("lib", flat("linux-x64")),
		"bin/bloodmoon": { link: "../lib/node_modules/bloodmoon/bloodmoon.js" },
		...within("npm", flat("win32-x64")),
		"npm/bloodmoon.cmd": "",
	});
	assert.equal(find({ system: { ...LINUX, path: path.join(root, "bin") } }).program?.path, path.join(root, "lib/node_modules", PACKAGE, "bloodmoon"));
	assert.equal(
		find({ system: { platform: "win32", arch: "x64", path: path.join(root, "npm") } }).program?.path,
		path.join(root, "npm/node_modules/@rofoundry/bloodmoon-win32-x64/bloodmoon.exe"),
	);
	// Without the package of the system, the launcher is started, and says so itself.
	fs.rmSync(path.join(root, "lib/node_modules/@rofoundry"), { recursive: true });
	assert.equal(find({ system: { ...LINUX, path: path.join(root, "bin") } }).program?.path, path.join(root, "bin/bloodmoon"));
});

test("the setting comes first, and nothing stands in for it", posix, t => {
	const root = folder(t, { ...flat("linux-x64"), "tools/bloodmoon": { program: "" }, "tools/text": "" });
	const setting = path.join(root, "tools/bloodmoon");
	assert.deepEqual(find({ setting, starts: [root] }), { program: { path: setting, from: "setting" } });
	assert.equal(find({ setting: "tools/bloodmoon", base: root }).program?.path, setting);
	for (const wrong of ["tools", "tools/text", "tools/missing"]) assert.match(find({ setting: wrong, base: root, starts: [root] }).problem ?? "", /there is no program/);
	assert.match(find({ setting: "node_modules/.bin/bloodmoon.cmd", base: root, system: { ...LINUX, platform: "win32" } }).problem ?? "", /has to be a bloodmoon\.exe/);
});
