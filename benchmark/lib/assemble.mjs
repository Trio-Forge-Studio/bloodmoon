// Makes a project folder for one variant of the game, at one size, on one stack: the source,
// its tsconfig.json and Rojo project, and the stack's packages, hard-linked.
import fs from "node:fs";
import path from "node:path";

export const BENCH = path.resolve(import.meta.dirname, "..");
export const GAME = path.join(BENCH, "game");
export const STACKS = path.join(BENCH, "stacks");

/** The stacks that compilers from a file bring (`addCompilers` in lib/compilers.mjs): `{ dir, tsconfig }` by name. */
const brought = new Map();
export const addStack = (name, stack) => {
	if (brought.has(name) || fs.existsSync(path.join(STACKS, name))) throw new Error(`the stack ${name} is there already`);
	brought.set(name, stack);
};
/** The folder of a stack: its package.json, its lockfile and its node_modules. */
export const stackDir = name => brought.get(name)?.dir ?? path.join(STACKS, name);

/**
 * The variants of the game. Each is `game/src` with layers over it:
 *
 * - `framework`: the services and controllers, written for Flamework 1.3.2. The plain variant takes
 *   them through `toPlain`, which drops their decorators and imports its own lifecycle interfaces.
 * - `flamework`: what only Flamework has: its networking, components and entry points.
 * - `flamework-v2`: the entry points of Flamework 2.0.0-beta.1. The other files of that variant go
 *   through `toFlameworkV2`: the package names change, and `@Service` and `@Controller` become `@Provider`.
 * - `plain`: remotes, components, the wiring and entry points of the variant without Flamework.
 */
export const VARIANTS = {
	plain: { layers: ["framework", "plain"], flamework: undefined },
	"flamework-v1": { layers: ["framework", "flamework"], flamework: "v1" },
	"flamework-v2": { layers: ["framework", "flamework", "flamework-v2"], flamework: "v2" },
};

/** A service or controller without Flamework: no decorator, and the lifecycle interfaces of `shared/lifecycle`. */
export function toPlain(text, target, src) {
	if (!text.includes("@flamework/")) return text;
	const lifecycle = path.relative(path.dirname(target), path.join(src, "shared/lifecycle")).replaceAll(path.sep, "/");
	const from = lifecycle.startsWith(".") ? lifecycle : `./${lifecycle}`;
	return text
		.replace(/^@(Service|Controller)\([^\n]*\)\n/gm, "")
		.replace(/import \{([^}]*)\} from "@flamework\/core";\n/g, (_, names) => {
			const kept = names
				.split(",")
				.map(name => name.trim())
				.filter(name => /^On[A-Z]/.test(name));
			return kept.length === 0 ? "" : `import { ${kept.join(", ")} } from "${from}";\n`;
		})
		.replace(/^(?!import).*@flamework\/.*$/m, line => {
			throw new Error(`${target}: the plain variant cannot take \`${line.trim()}\``);
		});
}

function copyTree(from, to, map) {
	for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
		const source = path.join(from, entry.name);
		const target = path.join(to, entry.name);
		if (entry.isDirectory()) {
			fs.mkdirSync(target, { recursive: true });
			copyTree(source, target, map);
		} else {
			const text = fs.readFileSync(source, "utf8");
			fs.writeFileSync(target, map ? map(text, target) : text);
		}
	}
}

/** What Flamework 2.0.0-beta.1 needs in place of 1.3.2's names. */
export function toFlameworkV2(text) {
	if (!text.includes("@flamework/")) return text;
	return text
		.replaceAll("@flamework/core", "@flamework-experimental/core")
		.replaceAll("@flamework/components", "@flamework-experimental/components")
		.replaceAll("@flamework/networking", "@flamework-experimental/networking")
		.replace(/@(Service|Controller)\(/g, "@Provider(")
		.replace(/import \{([^}]*)\} from "@flamework-experimental\/core"/g, (_, names) => {
			const list = names
				.split(",")
				.map(name => name.trim())
				.filter(name => name !== "")
				.map(name => (name === "Service" || name === "Controller" ? "Provider" : name));
			return `import { ${[...new Set(list)].join(", ")} } from "@flamework-experimental/core"`;
		});
}

export function tsconfig(stack, variant) {
	const flamework = VARIANTS[variant].flamework;
	const options = {
		allowSyntheticDefaultImports: true,
		downlevelIteration: true,
		jsx: "react",
		jsxFactory: "React.createElement",
		jsxFragmentFactory: "React.Fragment",
		module: "commonjs",
		moduleResolution: "Node",
		noLib: true,
		resolveJsonModule: true,
		experimentalDecorators: true,
		forceConsistentCasingInFileNames: true,
		moduleDetection: "force",
		strict: true,
		target: "ESNext",
		typeRoots: ["node_modules/@rbxts", ...(flamework === "v1" ? ["node_modules/@flamework"] : []), ...(flamework === "v2" ? ["node_modules/@flamework-experimental"] : [])],
		rootDir: "src",
		outDir: "out",
		incremental: true,
		tsBuildInfoFile: "out/tsconfig.tsbuildinfo",
		plugins:
			flamework === "v1"
				? [{ transform: "rbxts-transformer-flamework" }]
				: flamework === "v2"
					? [{ transform: "@flamework-experimental/transformer" }]
					: undefined,
		// What a stack that was brought wants otherwise. An option it sets to undefined is left out.
		...brought.get(stack)?.tsconfig,
	};
	for (const key of Object.keys(options)) if (options[key] === undefined) delete options[key];
	return { compilerOptions: options, include: ["src"] };
}

export function rojoProject(variant) {
	const flamework = VARIANTS[variant].flamework;
	const scope = flamework === "v1" ? "@flamework" : flamework === "v2" ? "@flamework-experimental" : undefined;
	// React's packages live in @rbxts-js and must be in the tree next to @rbxts.
	const modules = { $className: "Folder", "@rbxts": { $path: "node_modules/@rbxts" }, "@rbxts-js": { $path: "node_modules/@rbxts-js" } };
	if (scope) modules[scope] = { $path: `node_modules/${scope}` };
	return {
		name: "lanternfall",
		globIgnorePaths: ["**/package.json", "**/tsconfig.json"],
		tree: {
			$className: "DataModel",
			ServerScriptService: { $className: "ServerScriptService", TS: { $path: "out/server" } },
			ReplicatedStorage: {
				$className: "ReplicatedStorage",
				rbxts_include: { $path: "include", node_modules: modules },
				TS: { $path: "out/shared" },
			},
			StarterPlayer: {
				$className: "StarterPlayer",
				StarterPlayerScripts: { $className: "StarterPlayerScripts", TS: { $path: "out/client" } },
			},
			Workspace: { $className: "Workspace", $properties: { FilteredDeprecated: undefined } },
		},
	};
}

/** Writes the source of `variant` into `dir/src`: the game, then each layer over it, then what the generator made. */
export function writeSource(dir, variant, generated) {
	const src = path.join(dir, "src");
	fs.rmSync(src, { recursive: true, force: true });
	fs.mkdirSync(src, { recursive: true });
	const flamework = VARIANTS[variant].flamework;
	const map = (layer) => {
		if (flamework === "v2") return text => toFlameworkV2(text);
		if (flamework === undefined && layer === "framework") return (text, target) => toPlain(text, target, src);
		return undefined;
	};
	copyTree(path.join(GAME, "src"), src, map("src"));
	for (const layer of VARIANTS[variant].layers) copyTree(path.join(GAME, layer), src, map(layer));
	if (generated && fs.existsSync(path.join(generated, "src"))) {
		copyTree(path.join(generated, "src"), src, map("src"));
		for (const layer of VARIANTS[variant].layers) {
			const from = path.join(generated, layer);
			if (fs.existsSync(from)) copyTree(from, src, map(layer));
		}
	}
	if (flamework === undefined) {
		const left = [];
		const walk = at => {
			for (const entry of fs.readdirSync(at, { withFileTypes: true })) {
				const p = path.join(at, entry.name);
				if (entry.isDirectory()) walk(p);
				else if (fs.readFileSync(p, "utf8").includes("@flamework/")) left.push(path.relative(src, p));
			}
		};
		walk(src);
		if (left.length > 0) throw new Error(`The plain variant still imports Flamework in ${left.join(", ")}`);
	}
}

/**
 * Makes `to` hold what `from` holds, each file hard-linked (copied where a link cannot be made, as
 * across volumes). Node's own calls, so that it works on Windows as on Linux. A packages folder is
 * kept inside each project this way: roblox-ts and Flamework name what they find through a link
 * that leaves the project differently.
 */
export function linkTree(from, to) {
	fs.mkdirSync(to, { recursive: true });
	for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
		const source = path.join(from, entry.name);
		const target = path.join(to, entry.name);
		if (entry.isDirectory()) linkTree(source, target);
		else if (entry.isSymbolicLink()) {
			try {
				fs.symlinkSync(fs.readlinkSync(source), target);
			} catch {
				// npm's .bin links: nothing a build reads.
			}
		} else {
			try {
				fs.linkSync(source, target);
			} catch {
				fs.copyFileSync(source, target);
			}
		}
	}
}

/**
 * A project folder: `dir/src`, `tsconfig.json`, `default.project.json`, `package.json` and
 * `node_modules`, hard-linked from the stack's (or from `modules`) so that nothing is copied twice.
 */
export function assemble({ dir, stack, variant, generated, modules: from = path.join(stackDir(stack), "node_modules") }) {
	fs.mkdirSync(dir, { recursive: true });
	writeSource(dir, variant, generated);
	const project = rojoProject(variant);
	delete project.tree.Workspace.$properties;
	fs.writeFileSync(path.join(dir, "default.project.json"), JSON.stringify(project, null, "\t") + "\n");
	fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify(tsconfig(stack, variant), null, "\t") + "\n");
	// One package name for every stack: Flamework puts it in its identifiers.
	const pkg = JSON.parse(fs.readFileSync(path.join(stackDir(stack), "package.json"), "utf8"));
	fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ ...pkg, name: "benchmark-game", description: undefined }, null, "\t") + "\n");
	writeFlameworkBuild(dir, stack, variant, from);
	const modules = path.join(dir, "node_modules");
	if (!fs.existsSync(modules)) linkTree(from, modules);
	fs.rmSync(path.join(dir, "out"), { recursive: true, force: true });
	fs.rmSync(path.join(dir, "include"), { recursive: true, force: true });
	return dir;
}

/** The salt Flamework derives its remote ids from: fixed, so that every compiler gets the same. */
const FLAMEWORK_SALT = "b1oodm00n".repeat(15).slice(0, 128);

/**
 * Flamework keeps a random salt in `flamework.build` and makes one when the file is missing. Every
 * project starts from the same file instead, so that ids compare across compilers and builds.
 */
export function writeFlameworkBuild(dir, stack, variant, modules = path.join(stackDir(stack), "node_modules")) {
	const at = path.join(dir, "flamework.build");
	const transformer = { "flamework-v1": "rbxts-transformer-flamework", "flamework-v2": "@flamework-experimental/transformer" }[variant];
	if (!transformer) return fs.rmSync(at, { force: true });
	const manifest = path.join(modules, transformer, "package.json");
	// A stack without the transformer: the version is that of the runtime.
	const runtime = path.join(modules, "@flamework-experimental/core/package.json");
	const version = JSON.parse(fs.readFileSync(fs.existsSync(manifest) ? manifest : runtime, "utf8")).version;
	fs.writeFileSync(at, JSON.stringify({ version: 1, flameworkVersion: version, identifiers: {}, salt: FLAMEWORK_SALT }, null, "\t"));
}

/** The `.ts` and `.tsx` files of a project's source, relative to `src`. */
export function sourceFiles(dir) {
	const files = [];
	const walk = (at, rel) => {
		for (const entry of fs.readdirSync(at, { withFileTypes: true })) {
			const r = rel ? `${rel}/${entry.name}` : entry.name;
			if (entry.isDirectory()) walk(path.join(at, entry.name), r);
			else if (/\.tsx?$/.test(entry.name) && !entry.name.endsWith(".d.ts")) files.push(r);
		}
	};
	walk(path.join(dir, "src"), "");
	return files.sort();
}
