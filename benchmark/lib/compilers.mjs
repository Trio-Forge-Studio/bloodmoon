// The compilers the runner knows: roblox-ts and Bloodmoon. Others come from a file of your own, `--compilers-from FILE`: `addCompilers` below.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { BENCH, addStack, stackDir } from "./assemble.mjs";
import { ownFiles } from "./own.mjs";

export const TOOLS = path.join(BENCH, "tools");
const REPO = path.resolve(BENCH, "..");

const run = (file, args, options = {}) => (execFileSync(file, args, { encoding: "utf8", ...options }) ?? "").trim();

function stockRobloxTs({ id, stack, variants, label }) {
	// Asked for when it is used, as a stack from a file is known only after its compilers are made.
	const cli = () => path.join(stackDir(stack), "node_modules/roblox-ts/out/CLI/cli.js");
	return {
		id,
		label,
		stack,
		variants,
		reference: undefined,
		install() {
			if (!fs.existsSync(cli())) run("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: stackDir(stack), stdio: "inherit" });
		},
		version() {
			const pkg = p => JSON.parse(fs.readFileSync(path.join(stackDir(stack), "node_modules", p, "package.json"), "utf8")).version;
			// roblox-ts may bring its own copy of TypeScript; that is the one it compiles with.
			const nested = fs.existsSync(path.join(stackDir(stack), "node_modules/roblox-ts/node_modules/typescript"));
			const versions = { "roblox-ts": pkg("roblox-ts"), typescript: pkg(nested ? "roblox-ts/node_modules/typescript" : "typescript"), node: process.version };
			for (const name of ["rbxts-transformer-flamework", "@flamework-experimental/transformer"]) {
				if (fs.existsSync(path.join(stackDir(stack), "node_modules", name))) versions[name] = pkg(name);
			}
			return versions;
		},
		build: dir => ({ file: process.execPath, args: [cli(), "build", "-p", dir] }),
		watch: dir => ({ file: process.execPath, args: [cli(), "build", "-w", "-p", dir], ready: /Found 0 errors|Watching for file changes/ }),
	};
}

/**
 * The same roblox-ts on TypeScript 6.0.3 in the order of types of 7.1.2 (tests/reference/typescript/stock.cjs), which Bloodmoon follows. It is only what Bloodmoon's
 * output is compared with, never timed: people have the one on 5.9.3.
 */
function inOrderOfSeven(stock) {
	const from = path.join(REPO, "tests/reference/typescript");
	const six = path.join(from, "node_modules/typescript-6/package.json");
	const with7 = ({ args, ...rest }) => ({ ...rest, args: ["--require", path.join(from, "stock.cjs"), ...args] });
	return {
		...stock,
		id: "roblox-ts-seven",
		label: `${stock.label}, in the order of TypeScript 7.1.2`,
		untimed: true,
		install() {
			stock.install();
			if (!fs.existsSync(six)) run(process.execPath, [path.join(from, "setup.mjs")], { stdio: "inherit" });
		},
		version() {
			const made = ["stock.cjs", "six.cjs", "library.mjs"].reduce((h, file) => h.update(fs.readFileSync(path.join(from, file))), crypto.createHash("sha256"));
			return { ...stock.version(), typescript: JSON.parse(fs.readFileSync(six, "utf8")).version, "oracle-7": made.digest("hex").slice(0, 12) };
		},
		build: dir => with7(stock.build(dir)),
		watch: dir => with7(stock.watch(dir)),
	};
}

export const BLOODMOON_EXE = path.join(TOOLS, "bloodmoon");
const BLOODMOON_STAMP = path.join(TOOLS, "bloodmoon.json");

const stampOf = file => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {});
/** What a program with this stamp writes otherwise than roblox-ts on purpose: that of its commit, or of this checkout when nothing says which. */
const ownBy = stamp => variant => {
	const { commit = "", dirty } = stamp();
	return ownFiles(variant, /^[0-9a-f]{7,40}$/.test(commit) && !dirty ? commit : undefined);
};

const DEV = stockRobloxTs({ id: "roblox-ts-dev", label: "roblox-ts 3.0.0-dev-d850993", stack: "ts5-dev", variants: ["plain", "flamework-v1"] });

export const COMPILERS = [
	DEV,
	inOrderOfSeven(DEV),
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
		reference: "roblox-ts-seven",
		own: ownBy(() => stampOf(BLOODMOON_STAMP)),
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
			run(blood, ["build", "--release", ...(fs.existsSync(path.join(source, "workspace.blood")) ? ["bloodmoon.main"] : []), "-o", BLOODMOON_EXE], { cwd: source, stdio: "inherit" });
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
			own: ownBy(() => stampOf(`${alt}.json`)),
			install() {
				if (!fs.existsSync(alt)) throw new Error(`BLOODMOON_ALT: no file ${alt}`);
			},
			version: () => (fs.existsSync(`${alt}.json`) ? JSON.parse(fs.readFileSync(`${alt}.json`, "utf8")) : { commit: "unknown: no stamp beside BLOODMOON_ALT" }),
			build: dir => ({ file: alt, args: ["-p", dir] }),
			watch: dir => ({ file: alt, args: ["-w", "-p", dir] }),
		});
	}
	// BLOODMOON_ALSO: any number of Bloodmoon binaries in the same turns (against.mjs), as JSON: [{ "id", "label", "file", "args", "reference", "commit" }]. `args` are
	// further options, such as ["--cores", "1"]. The same file may be there twice, which shows what the machine makes up.
	// `reference` is "roblox-ts-dev" for one from before 0.1.0-alpha.10, which had the order of types of 5.9.3.
	// `commit` is what it was built from, when FILE.json beside it does not say so and it is not this checkout.
	for (const { id, label, file, args = [], reference = bloodmoon.reference, commit } of JSON.parse(process.env.BLOODMOON_ALSO ?? "[]")) {
		if (COMPILERS.some(c => c.id === id)) throw new Error(`BLOODMOON_ALSO: ${id} is there already`);
		COMPILERS.push({
			...bloodmoon,
			id,
			label,
			reference,
			own: ownBy(() => (commit ? { commit } : stampOf(`${file}.json`))),
			install() {},
			version: () => ({ label, ...(args.length > 0 && { args: args.join(" ") }) }),
			build: dir => ({ file, args: [...args, "-p", dir] }),
			watch: undefined,
		});
	}
}

export const byId = id => COMPILERS.find(c => c.id === id);

/**
 * Adds the compilers of a file. It is a JavaScript module whose default export is a function: it is given
 * `{ stockRobloxTs, run, ownFiles }` of this file and returns
 *
 * - `compilers`: entries as those of `COMPILERS`. `id` and `label`; `stack`, the packages it compiles against; `variants`, those it can
 *   build; `reference`, the id of the compiler whose Luau it must match; `divergences`, how that Luau may differ (lib/divergences.mjs);
 *   `install()`; `version()`, an object for the report; `build(dir)` and, when it has a watch mode, `watch(dir)`: `{ file, args }`.
 *   `scenarios` when it is timed in some only; `own(variant)`, the files that it writes otherwise on purpose (lib/own.mjs).
 * - `stacks`, when it needs others than those of `stacks/`: by name, `{ dir, tsconfig }`. `dir` holds a package.json and its lockfile, and
 *   `tsconfig` the compiler options that differ.
 * - `beside`: `{ plain: ID, flamework: ID }`, what against.mjs builds in turns with the programs it is given.
 */
export async function addCompilers(file) {
	const made = (await import(pathToFileURL(path.resolve(file)).href)).default({ stockRobloxTs, run, ownFiles });
	for (const [name, stack] of Object.entries(made.stacks ?? {})) addStack(name, stack);
	for (const c of made.compilers) {
		if (byId(c.id)) throw new Error(`${file}: ${c.id} is there already`);
		COMPILERS.push({ ...c, brought: true });
	}
	return made;
}
