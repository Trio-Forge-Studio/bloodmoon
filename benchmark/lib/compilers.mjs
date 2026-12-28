// The compilers the runner knows. To add one, add an entry: where its binary comes from, the
// stack whose packages it compiles against, the variants it can build, which compiler's Luau it
// must match, and the command line of a build (and of watch mode, if it has one).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { BENCH, STACKS } from "./assemble.mjs";

export const TOOLS = path.join(BENCH, "tools");
const REPO = path.resolve(BENCH, "..");

const run = (file, args, options = {}) => (execFileSync(file, args, { encoding: "utf8", ...options }) ?? "").trim();

function stockRobloxTs({ id, stack, variants, label }) {
	const cli = path.join(STACKS, stack, "node_modules/roblox-ts/out/CLI/cli.js");
	return {
		id,
		label,
		stack,
		variants,
		reference: undefined,
		install() {
			if (!fs.existsSync(cli)) run("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: path.join(STACKS, stack), stdio: "inherit" });
		},
		version() {
			const pkg = p => JSON.parse(fs.readFileSync(path.join(STACKS, stack, "node_modules", p, "package.json"), "utf8")).version;
			// roblox-ts may bring its own copy of TypeScript; that is the one it compiles with.
			const nested = fs.existsSync(path.join(STACKS, stack, "node_modules/roblox-ts/node_modules/typescript"));
			const versions = { "roblox-ts": pkg("roblox-ts"), typescript: pkg(nested ? "roblox-ts/node_modules/typescript" : "typescript"), node: process.version };
			for (const name of ["rbxts-transformer-flamework", "@flamework-experimental/transformer"]) {
				if (fs.existsSync(path.join(STACKS, stack, "node_modules", name))) versions[name] = pkg(name);
			}
			return versions;
		},
		build: dir => ({ file: process.execPath, args: [cli, "build", "-p", dir] }),
		watch: dir => ({ file: process.execPath, args: [cli, "build", "-w", "-p", dir], ready: /Found 0 errors|Watching for file changes/ }),
	};
}

const RBXTS_RS = { version: "0.1.8", repo: "https://github.com/rbxts-rs/rbxts-rs", toolchain: "1.100.0" };
const FLAMEWORK_RS = { version: "0.1.6", repo: "https://github.com/rbxts-rs/flamework-rs", toolchain: "1.100.0" };

function cargoTool({ id, label, pin, crate, binary, variants, reference, divergences }) {
	const root = path.join(TOOLS, `${binary}-${pin.version}`);
	const exe = path.join(root, "bin", binary);
	return {
		id,
		label,
		stack: "ts7",
		variants,
		reference,
		// Differences from stock its README documents as deliberate: lib/divergences.mjs.
		divergences,
		install() {
			if (fs.existsSync(exe)) return;
			const cargo = path.join(process.env.HOME, ".cargo/bin/cargo");
			run(cargo, [`+${pin.toolchain}`, "install", "--locked", "--git", pin.repo, "--tag", `v${pin.version}`, crate, "--root", root], { stdio: "inherit" });
		},
		version() {
			const info = Object.fromEntries(
				run(exe, ["--build-info"])
					.split("\n")
					.map(line => line.split(": ").map(s => s.trim())),
			);
			return { ...info, profile: "release (cargo install, fat LTO)" };
		},
		build: dir => ({ file: exe, args: ["build", "-p", dir] }),
		watch: dir => ({ file: exe, args: ["build", "-w", "--events", "json", "-p", dir], ready: /"(build|rebuild)[^"]*"[^\n]*"(ok|done|success)"|Found 0 errors/i }),
	};
}

export const BLOODMOON_EXE = path.join(TOOLS, "bloodmoon");
const BLOODMOON_STAMP = path.join(TOOLS, "bloodmoon.json");

export const COMPILERS = [
	stockRobloxTs({ id: "roblox-ts-dev", label: "roblox-ts 3.0.0-dev-d850993", stack: "ts5-dev", variants: ["plain", "flamework-v1"] }),
	// rbxts-rs and flamework-rs follow roblox-ts master at 68648b0 (their README), 128 commits past
	// the 3.0.0 release and 43 before Bloodmoon's pin. npm has that commit as 3.0.0-dev-68648b0.
	stockRobloxTs({
		id: "roblox-ts-68648b0",
		label: "roblox-ts 3.0.0-dev-68648b0",
		stack: "ts5-68648b0",
		variants: ["plain", "flamework-v1", "flamework-v2"],
	}),
	// The 3.0.0 release, on TypeScript 5.5.3: what most projects use today. Only with --compilers.
	{
		...stockRobloxTs({ id: "roblox-ts-3.0.0", label: "roblox-ts 3.0.0", stack: "ts5-300", variants: ["plain", "flamework-v1", "flamework-v2"] }),
		optional: true,
	},
	{
		id: "bloodmoon",
		label: "Bloodmoon",
		stack: "ts5-dev",
		variants: ["plain", "flamework-v1"],
		reference: "roblox-ts-dev",
		// Builds this checkout, and writes down what it was built from next to the binary.
		install() {
			if (fs.existsSync(BLOODMOON_STAMP) && !process.env.BENCH_REBUILD_BLOODMOON) return;
			const blood = process.env.BLOOD ?? "blood";
			// BLOODMOON_SRC: another checkout to build, such as a branch not merged yet.
			const source = process.env.BLOODMOON_SRC ? path.resolve(process.env.BLOODMOON_SRC) : REPO;
			const stamp = {
				// The last commit of the compiler itself: the benchmark's own commits touch only
				// benchmark/ and the line of AGENTS.md that names its check.
				commit: run("git", ["log", "-1", "--format=%H", "--", ".", ":!benchmark", ":!AGENTS.md"], { cwd: source }),
				branch: run("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd: source }),
				dirty: run("git", ["status", "--porcelain", "--", ".", ":!benchmark"], { cwd: source }) !== "",
				blood: run(blood, ["--version"]),
				profile: "blood build --release",
			};
			run(blood, ["build", "--release", "-o", BLOODMOON_EXE], { cwd: source, stdio: "inherit" });
			stamp.built = new Date().toISOString();
			fs.writeFileSync(BLOODMOON_STAMP, JSON.stringify(stamp, null, "\t"));
		},
		version() {
			if (!fs.existsSync(BLOODMOON_STAMP)) return { commit: "unknown: built outside the runner" };
			return JSON.parse(fs.readFileSync(BLOODMOON_STAMP, "utf8"));
		},
		build: dir => ({ file: BLOODMOON_EXE, args: ["-p", dir] }),
		watch: dir => ({ file: BLOODMOON_EXE, args: ["-w", "-p", dir] }),
	},
	cargoTool({
		id: "rbxts-rs",
		label: "rbxts-rs 0.1.8",
		pin: RBXTS_RS,
		crate: "rbxts_cli",
		binary: "rbxtsc",
		variants: ["plain"],
		reference: "roblox-ts-68648b0",
		divergences: ["jsx-order"],
	}),
	cargoTool({
		id: "flamework-rs",
		label: "flamework-rs 0.1.6 (rbxtsc-fw)",
		pin: FLAMEWORK_RS,
		crate: "rbxtsc_fw",
		binary: "rbxtsc-fw",
		variants: ["flamework-v2"],
		reference: "roblox-ts-68648b0",
		divergences: ["jsx-order", "ts7-order"],
	}),
];

// Bloodmoon on one core (`--cores 1`; since 0.1.0-alpha.6 it takes one to three by itself, by the size of the program), for the full build only.
{
	const bloodmoon = COMPILERS.find(c => c.id === "bloodmoon");
	COMPILERS.splice(COMPILERS.indexOf(bloodmoon) + 1, 0, {
		...bloodmoon,
		id: "bloodmoon-cores-1",
		label: "Bloodmoon --cores 1",
		// A stamp may name the program (`label`: "Bloodmoon 0.1.0-alpha.2", one that was published).
		version: () => {
			const { label = "Bloodmoon", ...stamp } = bloodmoon.version();
			return { ...stamp, label: `${label} --cores 1` };
		},
		scenarios: ["full"],
		build: dir => ({ file: BLOODMOON_EXE, args: ["--cores", "1", "-p", dir] }),
		watch: undefined,
	});
	// BLOODMOON_ALT: another Bloodmoon binary, built elsewhere (another branch, another version of
	// Blood), timed in the same series. What it was built from is read from PATH.json beside it,
	// written by whoever built it; BLOODMOON_ALT_LABEL names it in the tables.
	const alt = process.env.BLOODMOON_ALT && path.resolve(process.env.BLOODMOON_ALT);
	if (alt) {
		COMPILERS.splice(COMPILERS.indexOf(bloodmoon) + 1, 0, {
			...bloodmoon,
			id: "bloodmoon-alt",
			label: process.env.BLOODMOON_ALT_LABEL ?? "Bloodmoon (BLOODMOON_ALT)",
			install() {
				if (!fs.existsSync(alt)) throw new Error(`BLOODMOON_ALT: no file ${alt}`);
			},
			version: () => (fs.existsSync(`${alt}.json`) ? JSON.parse(fs.readFileSync(`${alt}.json`, "utf8")) : { commit: "unknown: no stamp beside BLOODMOON_ALT" }),
			build: dir => ({ file: alt, args: ["-p", dir] }),
			watch: dir => ({ file: alt, args: ["-w", "-p", dir] }),
		});
	}
	// BLOODMOON_ALSO: any number of Bloodmoon binaries in the same turns (against.mjs), as JSON: [{ "id", "label", "file", "args" }]. `args` are
	// further options, such as ["--cores", "1"]. The same file may be there twice, which shows what the machine makes up.
	for (const { id, label, file, args = [] } of JSON.parse(process.env.BLOODMOON_ALSO ?? "[]")) {
		if (COMPILERS.some(c => c.id === id)) throw new Error(`BLOODMOON_ALSO: ${id} is there already`);
		COMPILERS.push({
			...bloodmoon,
			id,
			label,
			install() {},
			version: () => ({ label, ...(args.length > 0 && { args: args.join(" ") }) }),
			build: dir => ({ file, args: [...args, "-p", dir] }),
			watch: undefined,
		});
	}
}

export const byId = id => COMPILERS.find(c => c.id === id);
