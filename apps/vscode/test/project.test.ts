import assert from "node:assert/strict";
import * as path from "node:path";
import { test } from "node:test";
import { installCommand, projectAround } from "../src/project.ts";
import { folder } from "./folders.ts";

test("a project has bloodmoon.json, or a package of roblox-ts or Bloodmoon", t => {
	const root = folder(t, {
		"settings/bloodmoon.json": "{}",
		"settings/src/ui/a.ts": "",
		"rbxtsc/package.json": '{ "devDependencies": { "roblox-ts": "^3.0.0" } }',
		"types/package.json": '﻿{ "dependencies": { "@rbxts/compiler-types": "3.0.0" } }',
		"library/package.json": '{ "peerDependencies": { "@rbxts/compiler-types": "*" } }',
		"own/package.json": '{ "devDependencies": { "bloodmoon": "0.9.0" } }',
	});
	assert.equal(projectAround(path.join(root, "settings/src/ui")), path.join(root, "settings"));
	for (const name of ["rbxtsc", "types", "library", "own"]) assert.equal(projectAround(path.join(root, name)), path.join(root, name));
});

test("everything else is none, a broken package.json too", t => {
	const root = folder(t, {
		"apps/site/package.json": '{ "name": "roblox-ts", "dependencies": { "react": "19.0.0" } }',
		"broken/package.json": '{ "dependencies": { "roblox-ts": ',
		"odd/package.json": '{ "dependencies": ["roblox-ts"], "devDependencies": null }',
		"text/package.json": '"roblox-ts"',
		"empty/a.ts": "",
	});
	for (const name of ["site", "broken", "odd", "text", "empty"]) assert.equal(projectAround(path.join(root, name)), undefined, name);
});

test("the command to install is that of the lockfile", t => {
	const root = folder(t, {
		"npm/package-lock.json": "",
		"yarn/yarn.lock": "",
		"bun/bun.lock": "",
		"old-bun/bun.lockb": "",
		"pnpm/pnpm-lock.yaml": "",
		"pnpm/pnpm-workspace.yaml": "",
		"pnpm/packages/game/package.json": "{}",
		"none/package.json": "{}",
	});
	const command = (name: string): string => installCommand(path.join(root, name));
	assert.equal(command("npm"), "npm install --save-dev bloodmoon@latest");
	assert.equal(command("none"), "npm install --save-dev bloodmoon@latest");
	assert.equal(command("yarn"), "yarn add --dev bloodmoon@latest");
	assert.equal(command("bun"), "bun add --dev bloodmoon@latest");
	assert.equal(command("old-bun"), "bun add --dev bloodmoon@latest");
	assert.equal(command("pnpm"), "pnpm add --save-dev --workspace-root bloodmoon@latest");
	assert.equal(command("pnpm/packages/game"), "pnpm add --save-dev bloodmoon@latest");
});
