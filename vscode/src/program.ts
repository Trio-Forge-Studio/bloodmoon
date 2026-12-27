// Finds the program to run: that of the settings, that of the project, or that of the PATH. The npm package `bloodmoon`
// only has a launcher for Node. The program is in a package of its own for each system, and that is what is looked for,
// so that no Node runs in between.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { manifest, upwards } from "./project.ts";

export interface System {
	platform: NodeJS.Platform;
	arch: string;
	/** What the environment variable PATH says. */
	path: string;
}

export interface Program {
	path: string;
	from: "setting" | "project" | "PATH";
	/** The version its package has, when it comes from one. */
	version?: string;
}

export interface Search {
	/** The setting `bloodmoon.path`, or an empty string. */
	setting: string;
	/** The folder where a relative path in that setting starts. */
	base: string | undefined;
	/** Where to look for the package of the project, and in the folders around each. */
	starts: string[];
	system: System;
}

/** The program, or why there is none, in a sentence. With neither, nobody has installed one. */
export interface Found {
	program?: Program;
	problem?: string;
}

export function findProgram({ setting, base, starts, system }: Search): Found {
	if (setting !== "") return fromSetting(setting, base, system);
	let problem: string | undefined;
	for (const start of starts) {
		for (const folder of upwards(start)) {
			const launcher = path.join(folder, "node_modules/bloodmoon");
			if (!fs.existsSync(path.join(launcher, "package.json"))) continue;
			const program = programOf(launcher, system);
			if (program !== undefined) return { program: named(program, "project") };
			problem ??= whyMissing(launcher, system);
			break;
		}
	}
	const program = onPath(system);
	if (program !== undefined) return { program: named(program, "PATH") };
	return problem === undefined ? {} : { problem };
}

function fromSetting(setting: string, base: string | undefined, system: System): Found {
	const asked = path.resolve(base ?? os.homedir(), setting.replace(/^~(?=[\\/])/, () => os.homedir()));
	if (system.platform === "win32" && path.extname(asked).toLowerCase() !== ".exe") {
		return { problem: `The setting "bloodmoon.path" is ${asked}, but it has to be a bloodmoon.exe.` };
	}
	if (!isProgram(asked, system)) return { problem: `The setting "bloodmoon.path" is ${asked}, but there is no program.` };
	return { program: named(asked, "setting") };
}

function named(program: string, from: Program["from"]): Program {
	const { name, version } = manifest(path.dirname(program)) ?? {};
	const isOurs = typeof name === "string" && name.startsWith("@rofoundry/bloodmoon-") && typeof version === "string";
	return isOurs ? { path: program, from, version } : { path: program, from };
}

function isProgram(file: string, { platform }: System): boolean {
	try {
		if (platform !== "win32") fs.accessSync(file, fs.constants.X_OK);
		return fs.statSync(file).isFile();
	} catch {
		return false;
	}
}

const fileName = ({ platform }: System): string => (platform === "win32" ? "bloodmoon.exe" : "bloodmoon");

/** The program that belongs to the package `bloodmoon` in `launcher`, found as Node would find it from there. */
function programOf(launcher: string, system: System): string | undefined {
	// With pnpm the package is a symbolic link, and what it needs lies beside the folder that this leads to.
	const real = fs.realpathSync(launcher);
	// Windows on ARM runs programs for x64, and VS Code for x64 can run on a Mac with ARM. A package manager installs only what
	// the machine can run, so what is there can be started.
	for (const arch of new Set([system.arch, "x64", "arm64"])) {
		for (const folder of upwards(real)) {
			const program = path.join(folder, "node_modules/@rofoundry", `bloodmoon-${system.platform}-${arch}`, fileName(system));
			if (isProgram(program, system)) return program;
		}
	}
	return undefined;
}

function whyMissing(launcher: string, { platform, arch }: System): string {
	const packages = manifest(launcher)?.optionalDependencies;
	const own = `bloodmoon-${platform}-${arch}`;
	if (typeof packages === "object" && packages !== null && !Object.hasOwn(packages, `@rofoundry/${own}`)) {
		return `There is no Bloodmoon for this system, ${platform}-${arch}.`;
	}
	return `Bloodmoon is installed in this project, but its package @rofoundry/${own} is missing: install again on this system, with optional dependencies.`;
}

function onPath(system: System): string | undefined {
	for (const folder of system.path.split(system.platform === "win32" ? ";" : ":")) {
		if (!path.isAbsolute(folder)) continue;
		const file = path.join(folder, fileName(system));
		if (isProgram(file, system)) {
			// `npm install --global` puts a link to the launcher there.
			const real = fs.realpathSync(file);
			return (path.basename(real) === "bloodmoon.js" ? programOf(path.dirname(real), system) : undefined) ?? file;
		}
		// On Windows it puts a script there, which cannot be started without a shell, beside the packages.
		const launcher = path.join(folder, "node_modules/bloodmoon");
		const program = system.platform === "win32" && fs.existsSync(launcher) ? programOf(launcher, system) : undefined;
		if (program !== undefined) return program;
	}
	return undefined;
}
