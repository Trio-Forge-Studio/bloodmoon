// node tests/scripts/public.mjs [--fetch] [--save] [--no-build] [--one-core] [--no-watch] [--exe=PATH] [--set=N] [--keep] [NAME]
// Compiles the public projects that `public.json` lists with stock roblox-ts and with Bloodmoon,
// and says which come out the same. With a NAME, only the projects whose repository has it, with
// everything that differs. Their code stays in `tests/reference/roblox-ts/.public/`, which git ignores: the list has
// the exact commit and the license of each, and which set it came in with: the sets are counted
// apart, so that the count of the first stays comparable. `--exe` names a Bloodmoon to run
// without building one, `--set` runs one set alone. `--fetch` only gets the projects and their
// packages, so that a later run needs no network. `--save` writes the result to `public.txt`, each
// set in a part of its own, and leaves the parts of the sets that did not run. It fails
// when a project that `public.txt` has as the same no longer is, and when any comes out with
// different Luau, which is worse than a refusal, or with a script that Luau's own compiler does not read.
//
// A repair can make Luau other than stock's here too. `ours/public.txt` lists the files where that is meant, each with the
// fixture of `ours.txt` that shows the reason and a hash of our Luau. They count apart, as "changed on purpose". Any other
// difference still fails, a second one in such a file too, and so does a line that is not needed any more. `--keep` writes
// the hashes of the listed files anew. It never adds a file: someone has to say why.
//
// Bloodmoon then builds each project three times more into the same folder: with nothing changed, with a
// new folder beside the sources, and with a line more in one file, which is taken out again. Each has to
// leave the files and the errors that a build from nothing gives, none missing and none too many. Where
// one does not, roblox-ts does the same steps, and what it leaves there too is right: a build that fails
// takes nothing away, and one can fail for what the last one wrote. What is left fails too.
//
// All of that is with one core. One build more, from nothing, is with four, for which Bloodmoon splits also a
// small program into groups. It has to give the same files, messages, order of messages and exit code as with
// one, or it fails. The builds over an earlier one are done with four cores as well, and the project is watched with
// four: from nothing, with a line more in one file, without it again, and with a type changed that many files import.
// Each time the output has to be what a build from nothing writes, or what roblox-ts leaves when it watches the
// same. `--one-core` leaves all of this out, `--no-watch` the watching. No time is taken of it.
//
// It fails as well when Bloodmoon takes longer than roblox-ts for a project, or three times as long as
// `public_times.txt` has it, which `--save` writes too. Both compilers run one after the other, so
// roblox-ts's own time tells how fast the machine is just then, and a project that looks slow is measured
// again. A development build of Bloodmoon is refused: it is several times slower than a release.
//
// Strangers read `public.txt`. The terminal shows the messages of both compilers, which quote the
// code of a project and name folders of this machine; the file gets only their codes and counts.
//
// Nothing of theirs runs: packages are installed without their scripts, and only those the
// code uses, as they were on one day. The one exception is Flamework's transformer,
// which roblox-ts loads. It, `@rbxts/compiler-types` and `@rbxts/types` have the versions that
// go with the pinned roblox-ts, as in a project that updates it. For the same reason an older
// `tsconfig.json` gets `"moduleDetection": "force"`, without which roblox-ts stops.
// `rbxts-transform-debug` and `rbxts-transform-env` are those of `tests/reference/transformers`, and every transformer uses the
// TypeScript of the project, without which it crashes. A project with one that Bloodmoon does
// not have is not run. One of many places has in `config` the file
// that one of them is compiled with.
// One that is a package of a repository of several has its folder in `dir`, and in `before` those of the packages it uses, which
// roblox-ts builds first. They are linked, as their own tools do, and `blood` refuses a checkout with links in it but in a
// folder whose name begins with a dot.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { forStock, ofProject } from "../reference/typescript/judge.mjs";
import { refusals } from "./compiles.mjs";
import { ofProjects, places } from "./ours.mjs";

const here = path.join(import.meta.dirname, "../fixtures");
const root = path.join(here, "../..");
// Both compilers name files by their real path, and roblox-ts tells its libraries by it.
fs.mkdirSync(path.join(root, "tests/reference/roblox-ts/.public"), { recursive: true });
const store = fs.realpathSync.native(path.join(root, "tests/reference/roblox-ts/.public"));
const args = process.argv.slice(2);
const option = name => args.find(a => a.startsWith(`--${name}=`))?.split("=")[1];
const exe = option("exe") ?? path.join(root, process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");
const only = args.find(a => !a.startsWith("--"));
const json = f => JSON.parse(fs.readFileSync(f, "utf8"));
/// The files where Luau other than stock's is meant.
const meant = ofProjects(json(path.join(here, "public.json")).map(p => p.repo));
/// Bloodmoon with so many cores.
const withCores = n => [exe, "--cores", String(n)];
/// The transformers that are built in, but Flamework's.
const BUILT_IN = ["rbxts-transform-debug", "rbxts-transform-env"];
const pinned = json(path.join(root, "tests/reference/roblox-ts/package.json")).dependencies;
const flamework = json(path.join(root, "tests/reference/flamework/package.json")).dependencies;
/// Packages are installed as they were on this day, so that every checkout has the same.
const DAY = "2026-12-24";
const stock = path.join(root, "tests/reference/roblox-ts/node_modules/roblox-ts/out/CLI/cli.js");
/// Stock roblox-ts on TypeScript 6.0.3 with the order of 7.1.2. With SEVEN in the environment, its type errors are those of 7.1.2.
const byStockCli = ["node", "--require", path.join(root, "tests/reference/typescript/stock.cjs"), stock, "build"];
// On Windows `npm` is a script, which only a shell can start.
const NPM = process.platform === "win32" ? [process.execPath, path.join(path.dirname(process.execPath), "node_modules/npm/bin/npm-cli.js")] : ["npm"];

const walk = dir => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true, recursive: true }) : [])
	.filter(e => e.isFile())
	.map(e => path.relative(dir, path.join(e.parentPath, e.name)).replaceAll("\\", "/"))
	.sort();

/// The versions that a workspace of pnpm or Bun lists by name, for its `catalog:` ones.
const catalogs = dir => {
	const found = new Map();
	// Bun keeps them in the first `package.json`, beside the workspaces or in them.
	const first = path.join(dir, "package.json");
	const { catalog, catalogs: named, workspaces } = fs.existsSync(first) ? json(first) : {};
	for (const [list, all] of [["default", catalog], ["default", workspaces?.catalog], ...Object.entries(named ?? {}), ...Object.entries(workspaces?.catalogs ?? {})]) {
		for (const [name, version] of Object.entries(all ?? {})) found.set(`${list} ${name}`, version);
	}
	const file = path.join(dir, "pnpm-workspace.yaml");
	let list;
	for (const l of fs.existsSync(file) ? fs.readFileSync(file, "utf8").split(/\r?\n/) : []) {
		if (/^\S/.test(l)) list = /^catalogs?:/.test(l) ? l.startsWith("catalogs") ? "" : "default" : undefined;
		else if (list !== undefined) {
			const m = l.match(/^\s+["']?([^"':]+(?:\/[^"':]+)?)["']?:\s*["']?([^"'\s]*)["']?\s*$/);
			if (m && !m[2]) list = m[1];
			else if (m) found.set(`${list} ${m[1]}`, m[2]);
		}
	}
	return found;
};

/// The tools of a project, which its code never imports.
const TOOL = /^(@types\/node|@typescript-eslint\/|@eslint\/|@commitlint\/|@changesets\/|@antfu\/|@isentinel\/eslint|roblox-ts$|rbxts-build$|typescript$|npm|eslint|prettier|husky|lint-staged|concurrently|jest|ts-node|tsx$|rimraf|simple-git-hooks|bumpp|darklua|rojo|typedoc|shx|cross-env)/;

/// Fetches a project at its commit and installs what its code needs, once.
const fetchProject = p => {
	const dir = path.join(store, p.repo.replace("/", "."));
	const done = path.join(dir, ".fetched");
	const wants = `${p.commit} 5\n`;
	if (fs.existsSync(done) && fs.readFileSync(done, "utf8") === wants) return dir;
	fs.rmSync(dir, { recursive: true, force: true });
	fs.mkdirSync(dir, { recursive: true });
	const git = (...a) => execFileSync("git", ["-c", "core.autocrlf=false", "-c", "core.longpaths=true", ...a], { cwd: dir, stdio: ["ignore", "ignore", "inherit"] });
	git("init", "--quiet");
	git("fetch", "--quiet", "--depth", "1", `https://github.com/${p.repo}.git`, p.commit);
	git("checkout", "--quiet", "FETCH_HEAD");
	fs.rmSync(path.join(dir, ".git"), { recursive: true, force: true });
	// Packages that came with the repository could stand where roblox-ts looks for a transformer.
	for (const e of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) if (e.name === "node_modules") fs.rmSync(path.join(e.parentPath, e.name), { recursive: true, force: true });
	const listed = catalogs(dir);
	const local = new Map(walk(dir).filter(f => /(^|\/)package\.json$/.test(f)).map(f => [json(path.join(dir, f)).name, path.join(dir, path.dirname(f))]));
	for (const sub of p.before ?? []) {
		install({ dir: sub }, dir, listed, local);
		onlyKnown(path.join(dir, sub, "tsconfig.json"));
		const made = spawnSync(byStockCli[0], [...byStockCli.slice(1), "-p", path.join(dir, sub)], { cwd: path.join(dir, sub), encoding: "utf8", timeout: 300_000, maxBuffer: 1 << 28 });
		if (made.status !== 0) throw new Error(`roblox-ts refuses its package ${sub}: ${plain(`${made.stdout}${made.stderr}`).trim().split("\n")[0].slice(0, 300)}`);
	}
	install(p, dir, listed, local);
	fs.writeFileSync(done, wants);
	return dir;
};

/// A name that stays inside `node_modules`.
const PACKAGE = /^(@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/i;

/// Stops a project whose configuration, or one it extends, names a transformer we do not have:
/// roblox-ts would run it.
const onlyKnown = file => {
	const read = ts.readConfigFile(file, ts.sys.readFile);
	const options = ts.parseJsonConfigFileContent(read.config ?? {}, ts.sys, path.dirname(file), undefined, file).options;
	for (const { transform } of options.plugins ?? []) {
		if (transform !== undefined && transform !== "rbxts-transformer-flamework" && !BUILT_IN.includes(transform)) throw new Error(`it needs the transformer ${transform}`);
	}
};

/// Installs what the code of one package of a project needs. Those of the same repository, whose
/// folders `local` has, are linked, as pnpm does.
const install = (p, dir, listed, local) => {
	const file = path.join(dir, p.dir ?? "", "package.json");
	const own = json(file);
	const needs = {};
	const linked = [];
	for (const [name, given] of Object.entries({ ...own.devDependencies, ...own.peerDependencies, ...own.dependencies })) {
		const version = given.startsWith("catalog:") ? listed.get(`${given.slice(8) || "default"} ${name}`) ?? given : given;
		if (BUILT_IN.includes(name) || TOOL.test(name)) continue;
		if (/^(workspace|file|link):/.test(version)) {
			// roblox-ts would run one that a configuration names.
			if (/transform/.test(name)) throw new Error(`it needs the transformer ${name}`);
			if (/^workspace:/.test(version) && local.has(name) && PACKAGE.test(name) && !(name in pinned)) linked.push(name);
			continue;
		}
		needs[name] = /^(@flamework\/|rbxts-transformer-flamework)/.test(name) ? flamework[name] ?? version : version;
	}
	const { "roblox-ts": compiler, ...types } = pinned;
	Object.assign(needs, types);
	// Without the package roblox-ts only warns and goes on, and that is not what the project asks for.
	const names = fs.readFileSync(path.join(path.dirname(file), p.config ?? "tsconfig.json"), "utf8");
	if (/"transform"\s*:\s*"rbxts-transformer-flamework"/.test(names)) needs["rbxts-transformer-flamework"] ??= flamework["rbxts-transformer-flamework"];
	const built = BUILT_IN.filter(name => own.devDependencies?.[name] ?? own.dependencies?.[name]);
	if (built.length || Object.keys(needs).some(n => /transformer/.test(n))) {
		needs.typescript = flamework.typescript;
		needs["roblox-ts"] = compiler;
	}
	fs.writeFileSync(file, JSON.stringify({ name: own.name, version: own.version, private: true, main: own.main, types: own.types, typings: own.typings, dependencies: needs, overrides: types }, null, "\t"));
	for (const lock of ["package-lock.json", "pnpm-lock.yaml", "yarn.lock", ".npmrc", "pnpm-workspace.yaml"]) fs.rmSync(path.join(path.dirname(file), lock), { force: true });
	// Or npm would look for the workspace around the package, and install all of it.
	execFileSync(NPM[0], [...NPM.slice(1), "install", "--workspaces=false", "--ignore-scripts", "--no-audit", "--no-fund", "--no-package-lock", "--legacy-peer-deps", "--loglevel=error", `--before=${DAY}`], { cwd: path.dirname(file), stdio: ["ignore", "ignore", "inherit"] });
	for (const name of linked) {
		const at = path.join(path.dirname(file), "node_modules", name);
		fs.mkdirSync(path.dirname(at), { recursive: true });
		fs.rmSync(at, { recursive: true, force: true });
		// Relative, so that a project can be copied. Windows only has absolute ones without rights of their own.
		const to = local.get(name);
		fs.symlinkSync(process.platform === "win32" ? to : path.relative(path.dirname(at), to), at, "junction");
	}
	for (const name of built) {
		const from = path.join(root, "tests/reference/transformers/node_modules");
		if (!fs.existsSync(path.join(from, name))) execFileSync("node", [path.join(root, "tests/reference/transformers/setup.mjs")], { stdio: ["ignore", "ignore", "inherit"] });
		const to = path.join(path.dirname(file), "node_modules");
		fs.cpSync(path.join(from, name), path.join(to, name), { recursive: true });
		fs.rmSync(path.join(to, name, "node_modules/typescript"), { recursive: true, force: true });
		// With the packages it needs, and what those need.
		const all = [name];
		for (const one of all) for (const needed of Object.keys(json(path.join(from, one, "package.json")).dependencies ?? {})) {
			if (needed === "typescript" || all.includes(needed) || !fs.existsSync(path.join(from, needed))) continue;
			all.push(needed);
			if (!fs.existsSync(path.join(to, needed))) fs.cpSync(path.join(from, needed), path.join(to, needed), { recursive: true });
		}
	}
	const options = path.join(path.dirname(file), p.config ?? "tsconfig.json");
	if (!fs.existsSync(options)) throw new Error("it has no tsconfig.json at its root");
	const text = fs.readFileSync(options, "utf8");
	if (!text.includes('"moduleDetection"') && !/"extends"/.test(text)) fs.writeFileSync(options, text.replace(/"compilerOptions"\s*:\s*\{/, '$& "moduleDetection": "force",'));
};

const ts = createRequire(stock)("typescript");
/// A declaration file with its statements, members and unions in one order, whatever theirs was.
const sorted = text => {
	const print = ts.createPrinter({ removeComments: true });
	const source = ts.createSourceFile("a.d.ts", text, ts.ScriptTarget.ESNext, true);
	const order = (f, list) => {
		const keyed = list.map(n => [print.printNode(ts.EmitHint.Unspecified, n, source), n]).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
		return f.createNodeArray(keyed.map(([, n]) => n));
	};
	const done = ts.transform(source, [({ factory: f }) => {
		const visit = node => {
			const n = ts.visitEachChild(node, visit, undefined);
			if (ts.isUnionTypeNode(n)) return f.updateUnionTypeNode(n, order(f, n.types));
			if (ts.isTypeLiteralNode(n)) return f.updateTypeLiteralNode(n, order(f, n.members));
			if (ts.isNamedExports(n)) return f.updateNamedExports(n, order(f, n.elements));
			if (ts.isSourceFile(n)) return f.updateSourceFile(n, order(f, n.statements));
			return n;
		};
		return visit;
	}]);
	return print.printFile(done.transformed[0]);
};

/// Luau without its comments and blank lines, to tell those apart from code that differs.
const bare = text => text.replace(/--\[(=*)\[[\s\S]*?\]\1\]|--[^\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\[(=*)\[[\s\S]*?\]\2\]/g, m => (m.startsWith("--") ? "" : m)).split("\n").map(l => l.trimEnd()).filter(l => l).join("\n");

/// What differs from build to build: the time, which `$compileTime` and `$git` write into the
/// code, and the ids that Flamework makes up.
const FRESH = /\b[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b|\b20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:?\d\d)?|\b1[78]\d{8}\b/g;

/// What Flamework's `obfuscation` made of the code, told from build to build. It gives names an id
/// made up on the spot, which `flamework.build` keeps, and puts lists of them in a random order.
/// So this puts the names back and sorts the entries of a table that all begin with one.
const unhidden = (text, names) => {
	for (const [name, id] of names) text = text.replaceAll(id, `<${name}>`);
	const hides = entry => /^\s*\[?"<[^">]*>"/.test(entry);
	const tidy = s => {
		let out = "";
		for (let i = 0; i < s.length; i++) {
			const word = s.slice(i).match(/^(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|--[^\n]*)/)?.[0];
			if (word) { out += word; i += word.length - 1; continue; }
			if (s[i] !== "{") { out += s[i]; continue; }
			// The entries up to the brace that closes this one.
			const entries = [""];
			let depth = 0;
			for (i++; i < s.length; i++) {
				const inner = s.slice(i).match(/^(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|--[^\n]*)/)?.[0];
				if (inner) { entries[entries.length - 1] += inner; i += inner.length - 1; continue; }
				if (depth === 0 && s[i] === "}") break;
				if ("{(".includes(s[i])) depth++;
				if ("})".includes(s[i])) depth--;
				if (depth === 0 && s[i] === ",") entries.push("");
				else entries[entries.length - 1] += s[i];
			}
			const done = entries.map(tidy);
			const full = done.filter(e => e.trim());
			out += `{${full.length > 1 && full.every(hides) ? full.map(e => e.trim()).sort().join(",\n") : done.join(",")}}`;
		}
		return out;
	};
	return tidy(text);
};

const plain = text => text.replace(/\x1b\[[0-9;]*m/g, "").replaceAll("\\", "/");
/// What a compiler says against a project, one line each: `path:line:col: CODE: text`.
const problems = (text, dir) => {
	const at = `${dir.replaceAll("\\", "/")}/`;
	return plain(text).split(/\r?\n/).flatMap(l => {
		const m = l.match(/^(.*?):(\d+):(\d+) - error (TS\S*|[^:]*?): (.*)$/) ?? l.match(/^(.*?):(\d+):(\d+): error ([^:]+): (.*)$/);
		return m ? [{ file: m[1].replace(at, ""), line: +m[2], col: +m[3], code: m[4].trim().replace(/^TS roblox-ts$/, "roblox-ts"), text: m[5] }] : [];
	});
};

/// The files in which TypeScript notes for `incremental` what a build was made of. Bloodmoon notes that
/// in a place and a form of its own, so these are not compared, and `part` says so.
const isInfo = f => f.endsWith(".tsbuildinfo");
/// Those that lie in the project itself, not in what was kept of a build.
const infos = dir => walk(dir).filter(f => isInfo(f) && !f.includes("node_modules") && !/^\.(stock|bloodmoon|again|cores)/.test(f));

/// Takes away what builds of a project left, so that the next is one from nothing.
const empty = (dir, config, top, hides) => {
	for (const o of [config.outDir, "include"]) fs.rmSync(path.join(dir, o), { recursive: true, force: true });
	for (const f of infos(dir)) fs.rmSync(path.join(dir, f));
	// What an earlier build of ours kept would be neither the work nor the time of this one.
	for (let d = dir; d.startsWith(top); d = path.dirname(d)) fs.rmSync(path.join(d, "node_modules/.cache/bloodmoon"), { recursive: true, force: true });
	// Or the second would take the ids that the first made up.
	if (hides) for (const d of [dir, top]) fs.rmSync(path.join(d, "flamework.build"), { force: true });
};

/// Runs a compiler on a project, and keeps what it writes in `dir/.NAME`.
/// Bloodmoon reads the settings of a build from `bloodmoon.json`, not from `rbxts` in `tsconfig.json`, and takes a project
/// for a package only when that says so. For its builds both are written there. The old name changes, so that every line stays where it was. Gives what puts them back.
const moveSettings = (command, dir) => {
	const before = new Map();
	const configs = command === byStockCli ? [] : fs.globSync("**/tsconfig*.json", { cwd: dir, exclude: f => path.basename(f) === "node_modules" });
	for (const file of configs.map(f => path.join(dir, f))) {
		const text = fs.readFileSync(file, "utf8");
		const old = ts.parseConfigFileTextToJson(file, text).config?.rbxts;
		// A scoped name makes a package of a project for roblox-ts only.
		const about = path.join(path.dirname(file), "package.json");
		const scoped = fs.existsSync(about) && /^@[^/]+\//.test(json(about).name ?? "") ? { type: "package" } : {};
		if (old === undefined && scoped.type === undefined) continue;
		const settings = path.join(path.dirname(file), "bloodmoon.json");
		if (!before.has(settings)) before.set(settings, fs.existsSync(settings) ? fs.readFileSync(settings, "utf8") : undefined);
		const own = fs.existsSync(settings) ? ts.parseConfigFileTextToJson(settings, fs.readFileSync(settings, "utf8")).config : {};
		const kept = Object.entries(old ?? {}).filter(([name]) => ["type", "rojo", "includePath", "allowCommentDirectives"].includes(name));
		fs.writeFileSync(settings, JSON.stringify({ ...own, build: { ...scoped, ...own.build, ...Object.fromEntries(kept) } }));
		before.set(file, text);
		fs.writeFileSync(file, text.replace(/"rbxts"(?=\s*:)/, '"rbxts, moved"'));
	}
	return () => {
		for (const [file, text] of before) text === undefined ? fs.rmSync(file) : fs.writeFileSync(file, text);
	};
};

const compile = (name, command, dir, config, top, hides, more = {}) => {
	const kept = path.join(dir, `.${name}`);
	const outs = [config.outDir, "include"].map(o => path.join(dir, o));
	fs.rmSync(kept, { recursive: true, force: true });
	empty(dir, config, top, hides);
	const undo = moveSettings(command, dir);
	const start = Date.now();
	const done = spawnSync(command[0], [...command.slice(1), "-p", path.join(dir, config.name)], { cwd: top, encoding: "utf8", timeout: 300_000, maxBuffer: 1 << 28, env: { ...process.env, ...more } });
	const took = Date.now() - start;
	undo();
	const noted = infos(dir).length > 0;
	fs.mkdirSync(kept, { recursive: true });
	for (const o of outs) if (fs.existsSync(o)) fs.renameSync(o, path.join(kept, path.basename(o)));
	// The names Flamework hid in this build, each with the id it got.
	const book = [dir, top].map(d => path.join(d, "flamework.build")).find(f => fs.existsSync(f));
	const { stringHashes = {}, identifiers = {} } = book ? JSON.parse(fs.readFileSync(book, "utf8")) : {};
	const hidden = Object.entries(stringHashes);
	const said = `${done.stdout ?? ""}\n${done.stderr ?? ""}`;
	return { ok: done.status === 0, status: done.status, said, found: problems(said, top), took, kept, noted, hidden, identifiers, signal: done.signal, timeout: done.error?.code === "ETIMEDOUT" };
};

/// What a compiler says without a place in the code, one line each.
const placeless = text => plain(text).split(/\r?\n/).flatMap(l => (/:\d+:\d+(:| -) error /.test(l) ? [] : l.match(/\berror( TS[^:]*)?: .*$/)?.[0] ?? []));

/// What a build that said `text` leaves of a project: what it says, and its files.
const leaves = (ok, text, dir, config, top, hides) => {
	const book = [dir, top].map(d => path.join(d, "flamework.build")).find(f => fs.existsSync(f));
	const names = hides && book ? Object.entries(json(book).stringHashes ?? {}) : [];
	const files = new Map();
	for (const o of [config.outDir, "include"]) for (const f of walk(path.join(dir, o))) {
		if (isInfo(f)) continue;
		const text = fs.readFileSync(path.join(dir, o, f), "utf8").replace(/\r\n/g, "\n");
		files.set(`${o}/${f}`, (hides && /\.luau?$/.test(f) ? unhidden(text, names) : text).replace(FRESH, "<fresh>"));
	}
	const [placed, others] = [problems(text, top), placeless(text)];
	return {
		ok, files,
		said: [ok ? "ends well" : "fails", ...[...placed.map(e => `${place(e)}: ${e.text}`), ...others].sort()].join("\n"),
		// The words of the two compilers may differ where their codes and places do not.
		codes: JSON.stringify([ok, placed.map(place).sort(), others.map(l => l.match(/TS\d+/)?.[0] ?? "").sort()]),
	};
};

/// The three files that most others import of those that export an object type, each with its text when that type has a
/// member more. What the file itself is compiled to stays as it was then, and the files that import it may not.
const typesOfMany = (dir, sources) => {
	const stem = f => f.replace(/(\.d)?\.tsx?$/, "").replace(/(^|\/)index$/, "");
	const users = new Map(sources.map(f => [f, 0]));
	const named = new Map(sources.map(f => [stem(f), f]));
	for (const f of sources) {
		const text = fs.readFileSync(path.join(dir, f), "utf8");
		for (const from of new Set([...text.matchAll(/\bfrom\s+["']([^"']+)["']/g)].map(m => m[1]))) {
			// A name that is not relative goes through `baseUrl` or `paths`: the end of it is enough here.
			const to = from.startsWith(".") ? path.posix.join(path.posix.dirname(f), from).replace(/\/$/, "") : from;
			const hit = named.get(to) ?? (from.startsWith(".") ? undefined : [...named].find(([s]) => s.endsWith(`/${to}`))?.[1]);
			if (hit && hit !== f) users.set(hit, users.get(hit) + 1);
		}
	}
	const found = [];
	for (const [f, n] of [...users].sort((a, b) => b[1] - a[1])) {
		if (!n || found.length === 3) break;
		const text = fs.readFileSync(path.join(dir, f), "utf8");
		const changed = text.replace(/^export (interface \w+( extends [\w., ]+)?|type \w+ =) \{(?=\r?\n)/m, "$&\n\tbloodmoonWasHere?: string;");
		if (changed !== text) found.push({ file: f, text: changed });
	}
	return found;
};

/// Builds a project from nothing, and then again over what that left: as it is, with a new folder in it,
/// with a line more in one file, and with a type changed that many files import. Where `like` is given, the steps of
/// another compiler, both are in the same files. Gives each of these steps as what a build from
/// nothing leaves, `wanted`, and what this one did, `given`.
const rebuild = (command, dir, config, top, hides, like) => {
	const outs = [config.outDir, "include"];
	const added = path.join(dir, ".bloodmoon.new");
	const build = () => {
		const back = moveSettings(command, dir);
		const done = spawnSync(command[0], [...command.slice(1), "-p", path.join(dir, config.name)], { cwd: top, encoding: "utf8", timeout: 300_000, maxBuffer: 1 << 28 });
		back();
		if (done.error) return { broke: true, said: `breaks off: ${done.error.code}`, files: new Map() };
		return leaves(done.status === 0, `${done.stdout ?? ""}\n${done.stderr ?? ""}`, dir, config, top, hides);
	};
	const steps = [];
	let edited, before;
	const undo = () => { if (edited) fs.writeFileSync(edited, before); edited = undefined; };
	try {
		empty(dir, config, top, hides);
		const nothing = build();
		steps.push({ how: "built again", wanted: nothing, given: build() });
		fs.mkdirSync(added, { recursive: true });
		fs.writeFileSync(path.join(added, "note.txt"), "new\n");
		steps.push({ how: "built with a new folder", wanted: nothing, given: build() });
		const sources = walk(dir).filter(f => /\.tsx?$/.test(f) && !/\.d\.ts$|(^|\/)(node_modules|\.[^/]*)\//.test(f) && !outs.some(o => f.startsWith(`${o}/`)));
		// Only a change to a file of the program starts a build, and tells anything.
		const own = path.join(dir, config.name || "tsconfig.json");
		const roots = new Set(ts.parseJsonConfigFileContent(ts.readConfigFile(own, ts.sys.readFile).config ?? {}, ts.sys, dir, undefined, own).fileNames.map(f => path.resolve(f)));
		const compiled = sources.filter(f => roots.has(path.resolve(dir, f)));
		let tries = [like?.find(s => s.file)?.file].filter(f => f);
		if (!like) {
			const fit = compiled.filter(f => {
				const text = fs.readFileSync(path.join(dir, f), "utf8");
				return /^export (const|function|class|interface|type) /m.test(text) && !/^export =/m.test(text);
			});
			tries = [...new Set([2, 1, 3].map(n => fit[(fit.length * n) >> 2]).filter(f => f))];
			if (!tries.length) console.log(`  no file of ${config.repo} to add a line to`);
		}
		for (const [n, f] of tries.entries()) {
			edited = path.join(dir, f);
			before = fs.readFileSync(edited);
			fs.appendFileSync(edited, LINE);
			const given = build();
			empty(dir, config, top, hides);
			const wanted = build();
			undo();
			// The line can break a project that uses all that a file exports. Another file tells more.
			if (nothing.ok && !wanted.ok && !given.ok && n + 1 < tries.length) {
				empty(dir, config, top, hides);
				build();
				continue;
			}
			steps.push({ how: "built after an edit", wanted, given, file: f });
			// An edit that shows nowhere would test nothing.
			if (nothing.ok && ![...wanted.files.values()].some(text => text.includes("bloodmoonWasHere"))) console.log(`  the line added to ${f} of ${config.repo} is not in the output`);
			break;
		}
		const types = like ? [like.find(s => s.type)?.type].filter(t => t) : typesOfMany(dir, compiled);
		for (const [n, type] of types.entries()) {
			empty(dir, config, top, hides);
			build();
			edited = path.join(dir, type.file);
			before = fs.readFileSync(edited);
			fs.writeFileSync(edited, type.text);
			const given = build();
			empty(dir, config, top, hides);
			const wanted = build();
			undo();
			// The member can be an error, and then nothing is written. Another type tells more.
			if (nothing.ok && !wanted.ok && !given.ok && n + 1 < types.length) continue;
			steps.push({ how: "built after a type changed", wanted, given, type });
			break;
		}
	} finally {
		undo();
		fs.rmSync(added, { recursive: true, force: true });
		empty(dir, config, top, hides);
	}
	return steps;
};

const LINE = '\nexport const bloodmoonWasHere = "again";\n';

/// Watches a project from nothing, adds a line to a file of it, takes it out again, and changes a type that many files
/// import. Gives these as `rebuild` does. `steps` are those of `rebuild`: they have the files, and what builds from nothing leave.
const watched = async (command, dir, config, top, hides, steps) => {
	const [nothing, edit, retyped] = [steps[0].wanted, steps.find(s => s.file), steps.find(s => s.type)];
	const found = [];
	empty(dir, config, top, hides);
	const back = moveSettings(command, dir);
	const child = spawn(command[0], [...command.slice(1), "-w", "-p", path.join(dir, config.name)], { cwd: top });
	let said = "";
	let over = false;
	for (const from of [child.stdout, child.stderr]) from.setEncoding("utf8").on("data", d => { said += d; });
	const ended = new Promise(done => child.on("error", done).on("exit", done)).then(() => { over = true; });
	const count = words => (said.match(words) ?? []).length;
	const begun = () => count(/Starting compilation in watch mode|File change detected/g);
	/// Waits for a build that is not one of the first `before`, and until none follows it: a file can be seen half written.
	const rest = async before => {
		let since = 0;
		for (const start = Date.now(); Date.now() - start < 60_000 && !over; await new Promise(go => setTimeout(go, 20))) {
			const n = begun();
			if (n <= before || count(/Found \d+ error/g) !== n) since = 0;
			else if (!since) since = Date.now();
			else if (Date.now() - since > 400) return true;
		}
		return false;
	};
	const step = async (how, wanted, change) => {
		const [before, from] = [begun(), said.length];
		change?.();
		if (await rest(before)) {
			const text = said.slice(from);
			found.push({ how, wanted, given: leaves(/Found 0 errors(?![\s\S]*Found \d)/.test(plain(text)), text, dir, config, top, hides) });
			return true;
		}
		found.push({ how, wanted, given: { broke: true, said: over ? `ends by itself: ${plain(said).trim().split("\n").at(-1)}` : "no build comes to an end", files: new Map() } });
		return false;
	};
	const kept = new Map([edit?.file, retyped?.type.file].filter(f => f).map(f => [path.join(dir, f), fs.readFileSync(path.join(dir, f))]));
	try {
		if (!(await step("watched", nothing))) return found;
		if (edit) {
			const edited = path.join(dir, edit.file);
			if (!(await step("watched, after an edit", edit.wanted, () => fs.appendFileSync(edited, LINE)))) return found;
			if (!(await step("watched, after the edit is taken back", nothing, () => fs.writeFileSync(edited, kept.get(edited))))) return found;
		}
		if (retyped) await step("watched, after a type changed", retyped.wanted, () => fs.writeFileSync(path.join(dir, retyped.type.file), retyped.type.text));
	} finally {
		child.kill();
		const late = setTimeout(() => child.kill("SIGKILL"), 5000);
		await ended;
		clearTimeout(late);
		for (const from of [child.stdout, child.stderr]) from.destroy();
		for (const [f, text] of kept) fs.writeFileSync(f, text);
		back();
		empty(dir, config, top, hides);
	}
	return found;
};

const differs = ({ wanted, given }) => wanted.said !== given.said || wanted.files.size !== given.files.size || [...wanted.files].some(([f, text]) => given.files.get(f) !== text);

/// What Bloodmoon's steps leave that neither a build from nothing leaves nor roblox-ts after the same steps, `right`,
/// each as the kind of difference and the file.
const odd = (ours, right) => {
	const found = [];
	for (const { how, wanted, given } of ours) {
		// roblox-ts can break off in watch mode, where a transformer fails on a program with errors.
		const step = right.find(s => s.how === how)?.given;
		const theirs = step?.broke ? undefined : step;
		if (given.broke && step?.broke && given.said === step.said) continue;
		// Who refuses a program writes nothing, and what was there before stays.
		const left = !theirs && !wanted.ok && !given.ok && !given.broke ? ours[0].wanted : wanted;
		const short = said => said.split("\n").slice(0, 3).join(" | ");
		if (wanted.said !== given.said && (!theirs || theirs.codes !== given.codes)) found.push([`${how}: other errors`, `from nothing: ${short(wanted.said)}\n    then:         ${short(given.said)}${theirs ? `\n    roblox-ts:    ${short(theirs.said)}` : ""}`]);
		if (given.broke) continue;
		for (const f of new Set([...left.files.keys(), ...given.files.keys()])) {
			const [a, b] = [left, given].map(s => s.files.get(f));
			if (a === b || (theirs && theirs.files.get(f) === b)) continue;
			found.push([`${how}: ${b === undefined ? "missing" : a === undefined ? "extra" : "different"} ${path.extname(f)}`, f]);
		}
	}
	return found;
};

/// What is wrong with builds over an earlier one, with one core and with four, and with watching with four.
const again = async (dir, config, top, hides) => {
	// After an edit, the type errors are 6.0.3's own: 7.1.2 was asked about what was there before.
	const theirs = byStockCli;
	let right;
	const found = [];
	for (const cores of args.includes("--one-core") ? [1] : [1, 4]) {
		const ours = rebuild(withCores(cores), dir, config, top, hides);
		const named = list => found.push(...list.map(([why, where]) => [cores === 1 ? why : `4 cores, ${why}`, where]));
		if (ours.some(differs)) named(odd(ours, (right ??= rebuild(theirs, dir, config, top, hides, ours))));
		if (cores === 1 || args.includes("--no-watch") || ours[0].wanted.broke) continue;
		const seen = await watched(withCores(cores), dir, config, top, hides, ours);
		if (seen.some(differs)) named(odd(seen, await watched(theirs, dir, config, top, hides, ours)));
	}
	return found;
};

/// Where a build with four cores is not as the one with one, each as the kind of difference and where it is.
const unlike = (one, four, hides) => {
	const found = [];
	const end = b => (b.timeout ? "takes over five minutes" : b.signal ? `is stopped by ${b.signal}` : `exit code ${b.status}`);
	if (end(one) !== end(four)) found.push(["4 cores: another exit code", `${end(one)}, with 4 cores ${end(four)}: ${plain(four.said).trim().split("\n").at(-1)}`]);
	// What a build says ends with how long it took.
	const [a, b] = [one, four].map(s => plain(s.said).replace(/\b\d+(\.\d+)? ?m?s\b/g, "<time>").split("\n"));
	const n = a.findIndex((l, i) => l !== b[i]);
	if (n >= 0 || a.length !== b.length) found.push([[...a].sort().join("\n") === [...b].sort().join("\n") ? "4 cores: messages in another order" : "4 cores: other messages", `${a[n] ?? ""}\n    with 4 cores: ${b[n < 0 ? a.length : n] ?? ""}`]);
	const [had, has] = [one, four].map(s => new Set(walk(s.kept).filter(f => !isInfo(f))));
	// The ids that Flamework makes up are others in each build.
	const read = (s, f) => {
		const bytes = fs.readFileSync(path.join(s.kept, f)).toString("latin1");
		return (hides && /\.luau?$/.test(f) ? unhidden(bytes, s.hidden) : bytes).replace(FRESH, "<fresh>");
	};
	for (const f of new Set([...had, ...has])) {
		const kind = !has.has(f) ? "missing" : !had.has(f) ? "extra" : read(one, f) !== read(four, f) ? "different" : undefined;
		if (kind) found.push([`4 cores: ${kind} ${path.extname(f)}`, f]);
	}
	return found;
};

/// The reason without what is particular to one file, so that equal gaps count together.
const reason = p => `${p.code}: ${p.text.replace(/'[^']*'/g, "'…'").replace(/"[^"]*"/g, '"…"')}`;
/// What Bloodmoon writes for a project and Luau's own compiler does not read.
const UNREAD = "Luau cannot read it";
const place = p => `${p.file}:${p.line}:${p.col}: ${p.code}`;

/// Whether the project of this `tsconfig.json` has Flamework hide its names. The ids of classes come
/// from a salt that is random unless the project gives one, so it gets one for both compilers.
const salted = file => {
	if (!fs.existsSync(file)) return false;
	const text = fs.readFileSync(file, "utf8");
	const code = text.replace(/^\s*\/\/.*$/gm, "");
	if (/"obfuscation"\s*:\s*true/.test(code)) {
		if (!/"salt"\s*:/.test(code)) fs.writeFileSync(file, text.replace(/"obfuscation"\s*:\s*true/, '$&, "salt": "bloodmoon"'));
		return true;
	}
	const base = code.match(/"extends"\s*:\s*"(\.[^"]+)"/);
	return base !== null && [base[1], `${base[1]}.json`].some(b => salted(path.join(path.dirname(file), b)));
};

/// How long Bloodmoon and roblox-ts took for each project, as last saved.
const timesFile = path.join(here, "public_times.txt");
const times = new Map((fs.existsSync(timesFile) ? fs.readFileSync(timesFile, "utf8") : "").split(/\r?\n/).flatMap(l => {
	const m = l.match(/^ *(\d+) +(\d+)  (\S+)$/);
	return m ? [[m[3], { ours: +m[1], stock: +m[2] }]] : [];
}));

/// Why Bloodmoon took too long for a project, or nothing. A second more says nothing.
const slowness = (repo, now) => {
	const before = times.get(repo);
	const expected = before ? before.ours * (now.stock / before.stock) : Infinity;
	if (now.ours >= 3 * expected && now.ours - expected > 1000) return `${(now.ours / expected).toFixed(1)} times as long as before`;
	if (now.ours - now.stock > 1000) return `${(now.ours / now.stock).toFixed(1)} times as long as roblox-ts`;
};

const judge = async p => {
	const top = fetchProject(p);
	const home = path.join(top, p.dir ?? "");
	const file = path.join(home, p.config ?? "tsconfig.json");
	const dir = path.dirname(file);
	const config = { repo: p.repo, outDir: "out", name: p.config ? path.basename(file) : "" };
	const text = fs.readFileSync(file, "utf8");
	onlyKnown(file);
	const out = text.match(/"outDir"\s*:\s*"([^"]+)"/);
	if (out) config.outDir = path.posix.normalize(out[1]).replace(/\/$/, "");
	const hides = salted(file);
	// Settings that nobody can read are for roblox-ts to refuse, and it is held to that below.
	let unread;
	const seven = await ofProject(file).catch(error => ((unread = error), {}));
	const known = path.join(store, ".errors.json");
	fs.writeFileSync(known, forStock(file, seven));
	const byStock = () => {
		const made = compile("stock", byStockCli, dir, config, home, hides, { SEVEN: known });
		// The library in `include/` is our own, `runtime/`.
		const library = path.join(root, "packages/compiler/runtime");
		for (const f of fs.readdirSync(library)) if (fs.existsSync(path.join(made.kept, "include", f))) fs.copyFileSync(path.join(library, f), path.join(made.kept, "include", f));
		return made;
	};
	let right = byStock();
	const inTransformer = s => /isDiagnosticWithLocation|transformers?[\\/.]/.test(s.said);
	// One that names nothing wrong may have broken off for want of memory, so it is asked again.
	if (!right.ok && !right.found.length && !inTransformer(right)) right = byStock();
	if (unread && (right.ok || right.found.length > 0)) throw unread;
	if (right.signal) throw new Error(`roblox-ts broke off: ${right.signal}`);
	// Without a transformer that the project names, what stock makes is no reference.
	const unrun = plain(right.said).match(/Transformer `?([^`\n]+?)`? was not found!/);
	if (unrun) throw new Error(`roblox-ts did not run the transformer ${unrun[1]}: ${plain(right.said).slice(unrun.index).split("\n").slice(1, 4).join(" ").trim().slice(0, 200)}`);
	const crashed = !right.ok && right.found.length === 0 && inTransformer(right);
	if (crashed) {
		// Flamework's transformer fails on any type error, with this TypeScript. Then the list of 7.1.2 stands.
		right.found = Object.entries(seven).flatMap(([f, all]) => {
			const at = path.resolve(path.dirname(file), f);
			const text = fs.readFileSync(at, "utf8");
			return all.map(e => {
				const before = text.slice(0, e.start).split(/\r\n|[\n\r\u2028\u2029]/);
				return { file: path.relative(home, at).replaceAll("\\", "/"), line: before.length, col: before.at(-1).length + 1, code: e.code, text: e.text.split("\n")[0] };
			});
		});
		// Nor is it one where a transformer stopped for another reason than the project's errors.
		if (!right.found.length) throw new Error(`a transformer stopped roblox-ts: ${plain(right.said).trim().split("\n")[0].slice(0, 200)}`);
	}
	const byUs = () => compile("bloodmoon", withCores(1), dir, config, home, hides);
	let ours = byUs();
	// A busy machine may have been why.
	if (ours.timeout) ours = byUs();
	const stale = ours.timeout ? [] : await again(dir, config, home, hides);
	const split = args.includes("--one-core") || ours.timeout ? [] : unlike(ours, compile("cores", withCores(4), dir, config, home, hides), hides);
	const now = { ours: ours.took, stock: right.took };
	for (let n = 0; n < 2 && !ours.timeout && slowness(p.repo, now); n++) {
		now.stock = Math.min(now.stock, compile("again", byStockCli, dir, config, home, hides, { SEVEN: known }).took);
		now.ours = Math.min(now.ours, compile("again", withCores(1), dir, config, home, hides).took);
	}
	const r = { meant: [], now, stale, split, slower: ours.timeout ? undefined : slowness(p.repo, now), p, right, ours, causes: new Map(), detail: [] };
	const add = (why, line) => { r.causes.set(why, (r.causes.get(why) ?? 0) + 1); r.detail.push(line); };
	/// It stops without naming a place in the code.
	const stops = () => {
		if (ours.ok || ours.timeout || ours.found.length > 0) return;
		const line = plain(ours.said).trim().split("\n")[0];
		add(`refused: ${line.replace(/ pc=\S+/, "").replaceAll(dir.replaceAll("\\", "/"), "").replace(/^\S+\.d\.ts: /, "").replace(/\d+/g, "N").slice(0, 160)}`, line);
	};
	if (ours.timeout) add("takes over five minutes", "takes over five minutes");
	if (right.ok) {
		if (!ours.ok) {
			for (const e of ours.found) add(`refused: ${reason(e)}`, `${place(e)}: ${e.text}`);
			stops();
			return { ...r, is: "refused" };
		}
		const [asked, given] = [right, ours].map(s => JSON.stringify([s.hidden.map(([name]) => name).sort(), s.identifiers]));
		if (hides && asked !== given) add("different names in flamework.build", `flamework.build\n    roblox-ts: ${asked}\n    bloodmoon: ${given}`);
		const wanted = walk(right.kept).filter(f => !isInfo(f));
		const made = new Set(walk(ours.kept).filter(f => !isInfo(f)));
		r.files = wanted.filter(f => /^(?!include).*\.luau?$/.test(f)).length;
		for (const f of wanted) {
			if (!made.delete(f)) { add(`missing: ${path.extname(f)}`, `missing ${f}`); continue; }
			const [a, b] = [right, ours].map(s => fs.readFileSync(path.join(s.kept, f), "utf8").replace(/\r\n/g, "\n"))
				.map((text, n) => (hides && /\.luau?$/.test(f) ? unhidden(text, [right, ours][n].hidden) : text).replace(FRESH, "<fresh>").split("\n"));
			const i = a.findIndex((l, n) => l !== b[n]);
			if (i < 0 && a.length === b.length) continue;
			const [mine, theirs] = [b, a].map(lines => lines.join("\n"));
			if (meant.fits(p.repo, f, mine, args.includes("--keep"))) {
				r.meant.push(`changed on purpose: ${f}, as ${meant.why(p.repo, f)} shows, at the lines ${places(theirs, mine).join(", ")}`);
				continue;
			}
			const n = i < 0 ? a.length : i;
			const moved = f.endsWith(".d.ts") && sorted(a.join("\n")) === sorted(b.join("\n"));
			const told = /\.luau?$/.test(f) && bare(a.join("\n")) === bare(b.join("\n"));
			add(moved ? "declarations in another order" : told ? "different comments" : `different ${f.endsWith(".d.ts") ? "declarations" : path.extname(f)}`, `${f}:${n + 1}\n    roblox-ts: ${a.slice(n, n + 3).join("\n               ")}\n    bloodmoon: ${b.slice(n, n + 3).join("\n               ")}`);
		}
		for (const f of made) add(`extra: ${path.extname(f)}`, `extra ${f}`);
		// Also where roblox-ts writes the same, a script that Luau's own compiler does not read is wrong.
		const scripts = walk(ours.kept).filter(f => /^(?!include).*\.luau?$/.test(f));
		for (const [i, why] of refusals(scripts.map(f => fs.readFileSync(path.join(ours.kept, f), "utf8"))).entries()) if (why) add(UNREAD, `${UNREAD}: ${scripts[i]}: ${why}`);
		const luau = [...r.causes.keys()].some(why => !/^(different comments|different declarations|declarations in another order|(missing|extra): \.ts)$/.test(why));
		const moved = [...r.causes.keys()].every(why => why === "declarations in another order");
		return { ...r, is: !r.causes.size ? (r.meant.length ? "changed on purpose" : "same") : r.causes.has(UNREAD) ? UNREAD : luau ? "DIFFERENT LUAU" : moved ? "declarations in another order" : r.causes.has("different comments") ? "different comments" : "different declarations" };
	}
	if (ours.ok) { add("accepted, though roblox-ts refuses it", right.said.trim().slice(0, 600)); return { ...r, is: "accepted" }; }
	stops();
	// Flamework's transformer has roblox-ts compile what it prints, which has other lines.
	const key = !crashed && fs.existsSync(path.join(home, "node_modules/rbxts-transformer-flamework")) ? p => `${p.file}: ${p.code}: ${p.text.slice(0, 30)}` : place;
	const theirs = new Set(right.found.map(key));
	const mine = new Set(ours.found.map(key));
	for (const e of ours.found) if (!theirs.has(key(e))) add(`also refuses: ${reason(e)}`, `only Bloodmoon: ${place(e)}: ${e.text}`);
	for (const e of right.found) if (!mine.has(key(e))) add(`misses: ${reason(e)}`, `only roblox-ts: ${place(e)}: ${e.text}`);
	if (right.found.length === 0) {
		// It stops before it compiles, for how the project is set up. So must Bloodmoon.
		r.detail.push(plain(right.said).trim().slice(0, 600));
		const words = s => plain(s).replace(/error( TS roblox-ts)?:/g, "").replace(/\W+/g, " ").trim();
		if (!ours.ok && words(right.said) === words(ours.said)) return { ...r, causes: new Map(), is: "same refusals" };
		return { ...r, is: "roblox-ts stops" };
	}
	return { ...r, is: r.causes.size ? "refused for another reason" : "same refusals" };
};

const chosen = json(path.join(here, "public.json")).filter(p => (!only || p.repo.toLowerCase().includes(only.toLowerCase())) && (!option("set") || String(p.set ?? 1) === option("set")));
if (args.includes("--fetch")) {
	let failed = 0;
	for (const p of chosen) {
		try {
			fetchProject(p);
		} catch (e) {
			failed++;
			console.log(`not fetched: ${p.repo}  ${String(e.message ?? e).split("\n")[0]}`);
		}
	}
	console.log(`${chosen.length - failed} of ${chosen.length} projects are here`);
	process.exit(failed ? 1 : 0);
}
if (!args.includes("--no-build") && !option("exe")) execFileSync("blood", ["build", "bloodmoon.main", "-o", exe], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });
// The words of its failures are in a development build only.
if (fs.readFileSync(exe).includes("blood failure at: ")) throw new Error(`${exe} is a development build, whose times say nothing: build it without --dev`);
const good = is => is === "same" || is === "same refusals" || is === "changed on purpose";
const results = [];
for (const p of chosen) {
	try {
		results.push(await judge(p));
	} catch (e) {
		results.push({ p, is: "not run", causes: new Map(), detail: [], why: String(e.message ?? e).split("\n")[0] });
	}
	const r = results.at(-1);
	for (const [why, file] of r.stale ?? []) {
		r.causes.set(why, (r.causes.get(why) ?? 0) + 1);
		r.detail.push(`${why}: ${file}`);
	}
	for (const [why, where] of r.split ?? []) {
		r.causes.set(why, (r.causes.get(why) ?? 0) + 1);
		r.detail.push(`${why}: ${where}`);
	}
	if (r.split?.length && good(r.is)) r.is = "other with 4 cores";
	if (r.stale?.length && good(r.is)) r.is = "differs when built again";
	r.shown = `${r.is.padEnd(30)} ${p.repo}  ${r.why ?? (r.right.ok ? `${r.files ?? walk(r.right.kept).filter(f => /^(?!include).*\.luau?$/.test(f)).length} files${r.meant.length ? `, ${r.meant.length} changed on purpose` : ""}` : `${r.right.found.length} errors by roblox-ts`)}${r.ours?.found.length ? `, ${r.ours.found.length} by Bloodmoon` : ""}`;
	console.log(`${r.shown}${r.ours ? `, ${r.right.took} ms and ${r.ours.took} ms` : ""}`);
	if (r.meant?.length) console.log(r.meant.map(l => `  ${l}`).join("\n"));
	if (only) console.log(r.detail.map(l => `  ${l}`).join("\n"));
}
/// A cause as `public.txt` has it: by the code of the message, without its words.
const cause = why => {
	const [, how, what] = why.match(/^(refused|also refuses|misses): ([\s\S]*)$/) ?? [];
	if (how) {
		const code = what.match(/^(TS\d+|roblox-ts|bloodmoon)(?=:|$)/)?.[1];
		return `${how}: ${{ "roblox-ts": "a rule of roblox-ts", bloodmoon: "not supported yet" }[code] ?? code ?? "without a place in the code"}`;
	}
	const [, kind, end] = why.match(/^(missing:|extra:|different) (\.\S+)$/) ?? [];
	return kind ? `${kind} ${/^\.(luau?|ts|json|rbxmx?)$/.test(end) ? end : "another kind of file"}` : why;
};
/// What came of the set `n`: for `public.txt`, or with the words of the messages for the terminal.
const part = (n, all, worded) => {
	const causes = new Map();
	for (const r of all) {
		const own = new Map();
		for (const [why, times] of r.causes) {
			const as = worded ? why : cause(why);
			own.set(as, (own.get(as) ?? 0) + times);
		}
		for (const [why, times] of own) {
			const c = causes.get(why) ?? { projects: 0, times: 0 };
			c.projects++;
			c.times += times;
			causes.set(why, c);
		}
	}
	const ranked = [...causes].sort((a, b) => b[1].projects - a[1].projects || b[1].times - a[1].times).map(([why, c]) => `${String(c.projects).padStart(4)} ${String(c.times).padStart(5)}  ${why}`);
	const unnoted = all.filter(r => r.right?.noted && !r.ours.noted).length;
	const apart = unnoted ? [`(but for the .tsbuildinfo that roblox-ts leaves in ${unnoted} of them and Bloodmoon does not)`] : [];
	const changed = all.filter(r => r.is === "changed on purpose").length;
	return [`Set ${n}: ${all.filter(r => good(r.is)).length - changed} of ${all.length} projects come out the same${changed ? `, and ${changed} but for what is changed on purpose` : ""}`, ...apart, ...all.map(r => (worded || !r.why ? r.shown : `${r.is.padEnd(30)} ${r.p.repo}  roblox-ts gave nothing to compare with`)), ...(ranked.length ? ["", "What makes the others differ: projects, times, cause", ...ranked] : [])].join("\n");
};
const told = worded => new Map([...new Set(results.map(r => r.p.set ?? 1))].map(n => [n, part(n, results.filter(r => (r.p.set ?? 1) === n), worded)]));
const table = path.join(here, "public.txt");
const HEAD = `Public projects, compiled by roblox-ts and by Bloodmoon. Written by tests/scripts/public.mjs --save.

These are other people's projects, at the commits that tests/fixtures/public.json names. None of their
code is in this repository. Where the two compilers differ, that is a fault of Bloodmoon, not of
the project, unless it is changed on purpose: tests/fixtures/ours/public.txt lists those files. A project
that roblox-ts itself refuses, often because it was written for an older version of it, comes out
the same when Bloodmoon refuses it with the same errors.`;
const saved = (fs.existsSync(table) ? fs.readFileSync(table, "utf8") : "").replace(/\r\n/g, "\n");
const before = new Map(saved.split(/\r?\n/).flatMap(l => {
	const m = l.match(/^(\S.*?) {2,}(\S+\/\S+)  /) ?? l.match(/^(refused for another reason) (\S+\/\S+)  /);
	return m ? [[m[2], m[1]]] : [];
}));
const lost = results.filter(r => good(before.get(r.p.repo)) && !good(r.is));
const wrong = results.filter(r => r.is === "DIFFERENT LUAU" || r.is === UNREAD);
if (!only) console.log(`\n${[...told(true).values()].join("\n\n")}\n`);
if (!only && args.includes("--save")) {
	const parts = told(false);
	for (const old of saved.split(/^(?=Set \d+: )/m).slice(1)) {
		const n = Number(old.match(/\d+/)[0]);
		if (!parts.has(n)) parts.set(n, old.trimEnd());
	}
	const text = [...parts].sort((a, b) => a[0] - b[0]).map(([, said]) => `${said}\n`).join("\n");
	const path_in = text.match(/^.*(?:\b[A-Za-z]:[\\/]|\\|(?:^|\s|['"`(])\/\w).*$/m);
	if (path_in) throw new Error(`public.txt would name a folder of this machine: ${path_in[0]}`);
	fs.writeFileSync(table, `${HEAD}\n\n${text}`);
	// One that got slower, or did not end, is held to its old time until it is repaired.
	for (const r of results) if (r.now && !r.slower && !r.ours.timeout) times.set(r.p.repo, r.now);
	const lines = json(path.join(here, "public.json")).filter(p => times.has(p.repo)).map(p => `${String(times.get(p.repo).ours).padStart(9)} ${String(times.get(p.repo).stock).padStart(9)}  ${p.repo}`);
	fs.writeFileSync(timesFile, `Milliseconds for each public project, from nothing built. Written by tests/scripts/public.mjs --save, which
reads it to see whether a project got slower. The machine did other work too, so only the two
numbers of a line can be compared.

Bloodmoon roblox-ts
${lines.join("\n")}\n`);
}
if (lost.length) console.log(`LOST: the same before, and not now\n${lost.map(r => `  ${r.p.repo}: ${r.is}`).join("\n")}`);
if (wrong.length) console.log(`DIFFERENT LUAU, OR WHAT LUAU CANNOT READ\n${wrong.map(r => `  ${r.is}: ${r.p.repo}`).join("\n")}`);
const stale = results.filter(r => r.stale?.length);
if (stale.length) console.log(`NOT AS FROM NOTHING when built again\n${stale.map(r => `  ${r.p.repo}: ${r.stale.length} differences, first ${r.stale[0][0]}`).join("\n")}`);
const split = results.filter(r => r.split?.length);
if (split.length) console.log(`OTHER WITH 4 CORES than with one\n${split.map(r => `  ${r.p.repo}: ${r.split.length} differences, first ${r.split[0][0]}`).join("\n")}`);
const listed = meant.wrong(results.filter(r => r.right));
if (args.includes("--keep")) meant.save();
if (listed.length) console.log(`THE LIST tests/fixtures/ours/public.txt\n${listed.map(l => `  ${l}`).join("\n")}`);
const slower = results.filter(r => r.slower);
if (slower.length) console.log(`SLOWER\n${slower.map(r => `  ${r.p.repo}: ${r.slower}`).join("\n")}`);
if (lost.length || wrong.length || stale.length || split.length || listed.length || slower.length) process.exitCode = 1;
