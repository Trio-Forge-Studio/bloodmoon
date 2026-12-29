// node release/npm/pack.mjs [--out DIR] [--release] SYSTEM=PROGRAM...
//
// Makes the npm packages of Bloodmoon in DIR (npm/out): `bloodmoon`, and one for each SYSTEM with
// its PROGRAM and the program that lies beside it, `bloodmoon-luau`, which `bloodmoon test` starts. It publishes nothing, and what it makes cannot be published by accident either:
// every package is `"private": true`, but with `--release`, which asks for the program of every
// SYSTEM. SYSTEM is one of those below.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const SYSTEMS = {
	"win32-x64": { os: "win32", cpu: "x64" },
	"linux-x64": { os: "linux", cpu: "x64", libc: "glibc" },
	"linux-arm64": { os: "linux", cpu: "arm64", libc: "glibc" },
	"darwin-arm64": { os: "darwin", cpu: "arm64" },
};
const here = import.meta.dirname;
const repo = path.join(here, "../..");
const given = process.argv.slice(2);
let out = path.join(here, "out");
let release = false;
const programs = new Map();
for (let i = 0; i < given.length; i++) {
	const cut = given[i].indexOf("=");
	if (given[i] === "--out") out = path.resolve(given[++i]);
	else if (given[i] === "--release") release = true;
	else if (cut > 0 && Object.hasOwn(SYSTEMS, given[i].slice(0, cut))) programs.set(given[i].slice(0, cut), path.resolve(given[i].slice(cut + 1)));
	else {
		console.error(`pack: ${given[i]} is not SYSTEM=PROGRAM, where SYSTEM is one of ${Object.keys(SYSTEMS).join(", ")}`);
		process.exit(2);
	}
}
const isWindows = system => SYSTEMS[system].os === "win32";
/** What `apps/bloodmoon-luau/build.mjs` made, beside the program. */
const luau = system => path.join(path.dirname(programs.get(system)), isWindows(system) ? "bloodmoon-luau.exe" : "bloodmoon-luau");
for (const system of programs.keys()) {
	if (fs.existsSync(luau(system))) continue;
	console.error(`pack: ${luau(system)} is missing: node apps/bloodmoon-luau/build.mjs makes it`);
	process.exit(2);
}
const lacking = Object.keys(SYSTEMS).filter(s => !programs.has(s));
if (release && lacking.length > 0) {
	console.error(`pack: a release needs a program for ${lacking.join(", ")} too`);
	process.exit(2);
}

const version = /^ {4}version: "([^"]+)"$/m.exec(fs.readFileSync(path.join(repo, "apps/bloodmoon/package.blood"), "utf8"))[1];
const main = JSON.parse(fs.readFileSync(path.join(here, "bloodmoon/package.json"), "utf8"));
if (release) delete main.private;
// The scope `@bloodmoon` is somebody else's, and `@rofoundry` holds other things too. Any scope comes before
// `bloodmoon` by name: see README.md.
const name = system => `@rofoundry/bloodmoon-${system}`;
const NOTICES = ["LICENSE", "THIRD_PARTY_NOTICES.md"];

fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith(".tgz") || f === "packages") fs.rmSync(path.join(out, f), { recursive: true });

/** Packs a package of `files`, a map from name to where it is copied from, or to its `{ text }`. Those of `run` are programs too. */
function pack(folder, manifest, files, run = []) {
	const dir = path.join(out, "packages", folder);
	fs.mkdirSync(dir, { recursive: true });
	fs.writeFileSync(path.join(dir, "package.json"), `${JSON.stringify(manifest, null, "\t")}\n`);
	for (const [to, from] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(dir, to)), { recursive: true });
		if (from.text === undefined) fs.copyFileSync(from, path.join(dir, to));
		else fs.writeFileSync(path.join(dir, to), from.text);
	}
	// A program that came through an artifact is not marked as one any more.
	for (const f of [...Object.values(manifest.bin), ...run]) fs.chmodSync(path.join(dir, f), 0o755);
	const said = execSync(`npm pack --json --offline --pack-destination "${out}"`, { cwd: dir, encoding: "utf8" });
	const [made] = JSON.parse(said);
	console.log(`${made.filename}: ${(made.size / 1e6).toFixed(2)} MB, ${(made.unpackedSize / 1e6).toFixed(2)} MB unpacked, ${made.files.length} files`);
}

const notices = Object.fromEntries(NOTICES.map(f => [f, path.join(repo, f)]));
const { license, repository, private: isPrivate } = main;
for (const [system, program] of programs) {
	const { os, cpu, libc } = SYSTEMS[system];
	const file = isWindows(system) ? "bloodmoon.exe" : "bloodmoon";
	const beside = path.basename(luau(system));
	const manifest = {
		name: name(system),
		version,
		...(isPrivate && { private: true }),
		description: `The program of ${main.name} for ${system}. Install ${main.name} instead.`,
		license,
		repository,
		// npm links it in the place of the launcher of the main package: see README.md.
		bin: { bloodmoon: file },
		files: [file, beside, ...NOTICES],
		os: [os],
		cpu: [cpu],
		...(libc && { libc: [libc] }),
		preferUnplugged: true,
	};
	pack(system, manifest, { [file]: program, [beside]: luau(system), ...notices }, [beside]);
}
// The declarations of the library `bloodmoon/...`, whose Luau is inside the program.
const kit = path.join(repo, "packages/library/modules");
// What stands between `// held: why` and `// end held`, or the end of the file, is on `main` and in no release yet. Without its declaration
// TypeScript knows no such name, so nobody can use it by accident. To release it, take the marks out.
const library = {};
for (const f of fs.readdirSync(kit, { recursive: true }).map(f => f.replaceAll("\\", "/")).filter(f => f.endsWith(".d.ts")).sort()) {
	const whole = fs.readFileSync(path.join(kit, f), "utf8").replaceAll("\r\n", "\n");
	const [first, ...others] = whole.split(/^\/\/ held: .*\n/m);
	const text = first + others.map(part => part.split(/^\/\/ end held\n/m).slice(1).join("// end held\n")).join("");
	if (/^\/\/ *(end )?held\b/m.test(text)) throw new Error(`${f}: \`// end held\` without a \`// held: why\` before it`);
	if (others.length > 0) {
		const names = of => [...of.matchAll(/^export (?:declare )?(?:function|const|type|interface) (\w+)/gm)].map(m => m[1]);
		console.log(`held back, of ${f}: ${[...new Set(names(whole))].filter(n => !names(text).includes(n)).join(", ")}`);
	}
	if (text.trim() !== "") library[f] = { text };
}
const declared = Object.keys(library);
main.files.push(...declared);
const optionalDependencies = Object.fromEntries(Object.keys(SYSTEMS).map(s => [name(s), version]));
pack("bloodmoon", { ...main, version, optionalDependencies }, { "bloodmoon.js": path.join(here, "bloodmoon/bloodmoon.js"), "README.md": path.join(here, "bloodmoon/README.md"), ...library, ...notices });
