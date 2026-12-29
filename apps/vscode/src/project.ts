// Which folders have a project for Bloodmoon, and how Bloodmoon is installed there.
import * as fs from "node:fs";
import * as path from "node:path";

/** `start` and the folders around it, the nearest first. */
export function* upwards(start: string): Generator<string> {
	for (let at = path.resolve(start); ; at = path.dirname(at)) {
		yield at;
		if (path.dirname(at) === at) return;
	}
}

/** What the `package.json` in `folder` says, or nothing when it is missing or broken. */
export function manifest(folder: string): Record<string, unknown> | undefined {
	try {
		const read: unknown = JSON.parse(fs.readFileSync(path.join(folder, "package.json"), "utf8").replace(/^﻿/, ""));
		return typeof read === "object" && read !== null ? (read as Record<string, unknown>) : undefined;
	} catch {
		return undefined;
	}
}

const LISTS = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"];
const PACKAGES = ["bloodmoon", "roblox-ts", "@rbxts/compiler-types"];

function isProject(folder: string): boolean {
	if (fs.existsSync(path.join(folder, "bloodmoon.json"))) return true;
	const said = manifest(folder);
	return LISTS.some(list => {
		const packages = said?.[list];
		return typeof packages === "object" && packages !== null && PACKAGES.some(name => Object.hasOwn(packages, name));
	});
}

/** The nearest folder around `start` with a project of roblox-ts or Bloodmoon. */
export function projectAround(start: string): string | undefined {
	for (const folder of upwards(start)) if (isProject(folder)) return folder;
	return undefined;
}

const LOCKFILES: [file: string, command: string][] = [
	["pnpm-lock.yaml", "pnpm add --save-dev"],
	["yarn.lock", "yarn add --dev"],
	["bun.lock", "bun add --dev"],
	["bun.lockb", "bun add --dev"],
	["package-lock.json", "npm install --save-dev"],
	["npm-shrinkwrap.json", "npm install --save-dev"],
];

/** The command that installs or updates Bloodmoon in the project in `folder`, with the package manager of its lockfile. */
export function installCommand(folder: string): string {
	let command = "npm install --save-dev";
	for (const around of upwards(folder)) {
		const lockfile = LOCKFILES.find(([file]) => fs.existsSync(path.join(around, file)));
		if (lockfile === undefined) continue;
		command = lockfile[1];
		break;
	}
	// pnpm refuses to add a package to the root of a workspace without being told that this is meant.
	if (command.startsWith("pnpm") && fs.existsSync(path.join(folder, "pnpm-workspace.yaml"))) command += " --workspace-root";
	return `${command} bloodmoon@latest`;
}
