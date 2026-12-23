// The compilers the runner knows. To add one, add an entry: where its binary comes from, the
// stack whose packages it compiles against, the variants it can build, which compiler's Luau it
// must match, and the command line of a build (and of watch mode, if it has one).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { BENCH, STACKS } from "./assemble.mjs";

export const TOOLS = path.join(BENCH, "tools");
const REPO = path.resolve(BENCH, "..");

const run = (file, args, options = {}) => execFileSync(file, args, { encoding: "utf8", ...options }).trim();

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
			const versions = { "roblox-ts": pkg("roblox-ts"), typescript: pkg("roblox-ts/node_modules/typescript") ?? pkg("typescript"), node: process.version };
			for (const name of ["rbxts-transformer-flamework", "@flamework-experimental/transformer"]) {
				if (fs.existsSync(path.join(STACKS, stack, "node_modules", name))) versions[name] = pkg(name);
			}
			return versions;
		},
		build: dir => ({ file: process.execPath, args: [cli, "build", "-p", dir] }),
		watch: dir => ({ file: process.execPath, args: [cli, "build", "-w", "-p", dir], ready: /Found 0 errors|Watching for file changes/ }),
	};
}

/** Several runs of `node_modules/typescript` hold, when roblox-ts brings its own copy. */
function patchTypescriptVersion(compiler) {
	const original = compiler.version;
	compiler.version = () => {
		const versions = original();
		const nested = path.join(STACKS, compiler.stack, "node_modules/roblox-ts/node_modules/typescript/package.json");
		const top = path.join(STACKS, compiler.stack, "node_modules/typescript/package.json");
		versions.typescript = JSON.parse(fs.readFileSync(fs.existsSync(nested) ? nested : top, "utf8")).version;
		return versions;
	};
	return compiler;
}

const RBXTS_RS = { version: "0.1.7", repo: "https://github.com/rbxts-rs/rbxts-rs", toolchain: "1.100.0" };
const FLAMEWORK_RS = { version: "0.1.5", repo: "https://github.com/rbxts-rs/flamework-rs", toolchain: "1.100.0" };

function cargoTool({ id, label, pin, crate, binary, variants, reference }) {
	const root = path.join(TOOLS, `${binary}-${pin.version}`);
	const exe = path.join(root, "bin", binary);
	return {
		id,
		label,
		stack: "ts7",
		variants,
		reference,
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

const BLOODMOON_EXE = path.join(TOOLS, "bloodmoon");

export const COMPILERS = [
	patchTypescriptVersion(
		stockRobloxTs({ id: "roblox-ts-dev", label: "roblox-ts 3.0.0-dev-d850993", stack: "ts5-dev", variants: ["plain", "flamework-v1"] }),
	),
	patchTypescriptVersion(
		stockRobloxTs({
			id: "roblox-ts-3.0.0",
			label: "roblox-ts 3.0.0",
			stack: "ts5-300",
			variants: ["plain", "flamework-v1", "flamework-v2"],
		}),
	),
	{
		id: "bloodmoon",
		label: "Bloodmoon",
		stack: "ts5-dev",
		variants: ["plain", "flamework-v1"],
		reference: "roblox-ts-dev",
		install() {
			if (fs.existsSync(BLOODMOON_EXE) && !process.env.BENCH_REBUILD_BLOODMOON) return;
			const blood = process.env.BLOOD ?? "blood";
			run(blood, ["build", "--release", "-o", BLOODMOON_EXE], { cwd: REPO, stdio: "inherit" });
		},
		version() {
			const commit = run("git", ["rev-parse", "HEAD"], { cwd: REPO });
			const dirty = run("git", ["status", "--porcelain", "--", ".", ":!benchmark"], { cwd: REPO }) !== "";
			const blood = process.env.BLOOD ?? "blood";
			let bloodVersion = "unknown";
			try {
				bloodVersion = run(blood, ["--version"]);
			} catch {}
			return { commit, dirty, blood: bloodVersion, profile: "blood build --release", built: fs.statSync(BLOODMOON_EXE).mtime.toISOString() };
		},
		build: dir => ({ file: BLOODMOON_EXE, args: ["-p", dir] }),
		watch: undefined,
	},
	cargoTool({
		id: "rbxts-rs",
		label: "rbxts-rs 0.1.7",
		pin: RBXTS_RS,
		crate: "rbxts_cli",
		binary: "rbxtsc",
		variants: ["plain"],
		reference: "roblox-ts-3.0.0",
	}),
	cargoTool({
		id: "flamework-rs",
		label: "flamework-rs 0.1.5 (rbxtsc-fw)",
		pin: FLAMEWORK_RS,
		crate: "rbxtsc_fw",
		binary: "rbxtsc-fw",
		variants: ["flamework-v2"],
		reference: "roblox-ts-3.0.0",
	}),
];

export const byId = id => COMPILERS.find(c => c.id === id);
