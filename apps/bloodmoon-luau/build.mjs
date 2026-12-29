// node apps/bloodmoon-luau/build.mjs [OUT]
//
// Compiles Luau, `shim.cpp`, the files of `packages/testing/luau` and the fonts of `packages/layout` into one library in `apps/bloodmoon-luau/lib`, which `blood build` and
// `blood test` in this folder link; with OUT also builds the program `bloodmoon-luau`, as OUT. What did not change is
// not compiled again, so `apps/bloodmoon-luau/lib` is worth keeping between two runs on a build machine.
//
// Blood could compile the C++ itself, but not so that the program runs on any machine of its system, without a C++
// library beside it; and it would compile most of it again on every build.
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const here = import.meta.dirname;
const lib = path.join(here, "lib");
const luau = path.join(here, "../../packages/testing/luau");
const isWindows = process.platform === "win32";
const PARTS = ["VM", "Compiler", "Ast", "Bytecode", "Common"];

const fail = why => {
	console.error(`apps/bloodmoon-luau/build.mjs: ${why}`);
	process.exit(1);
};
const cc = process.env.BLOOD_CC || "clang";
const ask = (...args) => {
	const done = spawnSync(cc, args, { encoding: "utf8" });
	if (done.error || done.status !== 0) fail(`cannot run ${cc}: name Clang 16 or newer in BLOOD_CC`);
	return done.stdout.trim();
};

const flags = [
	"-std=c++17", "-O2", "-DNDEBUG", "-fno-math-errno", "-ffunction-sections", "-fdata-sections",
	...PARTS.flatMap(p => ["include", "src"].map(d => `-I${path.join("luau", p, d)}`)),
];
// No processor that npm's packages are for lacks these. Where it can, Luau asks the processor itself for more.
if (process.arch === "x64") flags.push("-march=x86-64");
// The C++ library and Microsoft's part of the C library come along; the rest is in Windows since 10. Blood
// links the program, so the objects name no library themselves: `package.blood` and `LINK` below do.
// Microsoft's C++ library refuses a Clang that is a little older than itself, and GitHub's machines have such a pair.
if (isWindows) flags.push("-fms-runtime-lib=static", "-D_CRT_SECURE_NO_WARNINGS", "-D_ALLOW_COMPILER_AND_STL_VERSION_MISMATCH", "-Xclang", "-fno-autolink");
else flags.push("-fPIC", "-fvisibility=hidden");

const files = dir => fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => path.join(e.parentPath, e.name)).sort();
fs.mkdirSync(lib, { recursive: true });

// The Luau of `packages/testing/luau`, for `Luau.file`: names and texts in turn. Without its tests.
const literal = bytes => {
	let out = "";
	for (const b of bytes) {
		if (b === 10) out += '\\n"\n"';
		// A question mark too, as two of them mean something in C++.
		else if (b < 32 || b > 126 || '"\\?'.includes(String.fromCharCode(b))) out += `\\${b.toString(8).padStart(3, "0")}`;
		else out += String.fromCharCode(b);
	}
	return `"${out}"`;
};
const parts = [];
for (const f of files(luau)) {
	const name = path.relative(luau, f).replaceAll("\\", "/");
	if (!name.endsWith(".luau") || name.startsWith("tests/")) continue;
	// Git may have written it with the line ends of Windows.
	const bytes = fs.readFileSync(f).filter(b => b !== 13);
	parts.push(`{${Buffer.byteLength(name)}, ${literal(Buffer.from(name))}}`, `{${bytes.length}, ${literal(bytes)}}`);
}
const texts = path.join(lib, "files.cpp");
const text = `// Made by apps/bloodmoon-luau/build.mjs from packages/testing/luau.
#include <cstddef>
#include <cstring>

static const struct { size_t size; const char* text; } parts[] = {
${parts.join(",\n")}
};

// Copies the name of a file, or its text for the number after, as much as there is room for. The answer is the whole
// size, and 0 after the last.
extern "C" size_t bm_luau_file(unsigned number, char* out, size_t room)
{
    if (number >= sizeof(parts) / sizeof(parts[0]))
        return 0;
    if (size_t size = parts[number].size < room ? parts[number].size : room)
        memcpy(out, parts[number].text, size);
    return parts[number].size;
}
`;
if (!fs.existsSync(texts) || fs.readFileSync(texts, "utf8") !== text) fs.writeFileSync(texts, text);


// `packages/layout` itself becomes a part of the program's own source. A dependency would make this folder a member of the workspace at
// the top, and then Bloodmoon's own build and tests would want Luau.
const layout = path.join(here, "src/layout");
const from = path.join(here, "../../packages/layout/src");
const wanted = fs.readdirSync(from).filter(f => f.endsWith(".blood") && !f.endsWith("_tests.blood"));
fs.mkdirSync(layout, { recursive: true });
for (const f of fs.readdirSync(layout)) if (!wanted.includes(f)) fs.rmSync(path.join(layout, f));
for (const f of wanted) {
	const text = fs.readFileSync(path.join(from, f), "utf8");
	const copy = path.join(layout, f);
	if (!fs.existsSync(copy) || fs.readFileSync(copy, "utf8") !== text) fs.writeFileSync(copy, text);
}

// The fonts of `packages/layout/fonts`, for `bm_font`, as numbers: a literal of that size takes a compiler long to read as text.
const fontFolder = path.join(here, "../../packages/layout/fonts");
const faces = fs.readFileSync(path.join(fontFolder, "list.txt"), "utf8").trim().split(/\r?\n/).map(line => line.split(" "));
const fontText = `// Made by apps/bloodmoon-luau/build.mjs from packages/layout/fonts.
#include <cstddef>
#include <cstring>

${faces.map(([, , file], i) => {
	const bytes = fs.readFileSync(path.join(fontFolder, file));
	const words = [];
	for (let at = 0; at < bytes.length; at += 8) {
		const part = Buffer.alloc(8);
		bytes.copy(part, 0, at, at + 8);
		words.push(`0x${part.readBigUInt64LE().toString(16)}`);
	}
	return `// ${file}\nstatic const unsigned long long font${i}[] = {${words.join(",")}};`;
}).join("\n")}

const unsigned char* bm_font(const char* name, size_t name_size, size_t* size)
{
    static const struct { const char* name; const void* data; size_t size; } all[] = {
${faces.map(([family, weight, file], i) => `        {"${family} ${weight}", font${i}, ${fs.statSync(path.join(fontFolder, file)).size}},`).join("\n")}
    };
    for (const auto& one : all)
    {
        if (strlen(one.name) != name_size || memcmp(one.name, name, name_size) != 0)
            continue;
        *size = one.size;
        return static_cast<const unsigned char*>(one.data);
    }
    return nullptr;
}
`;
const fonts = path.join(lib, "fonts.cpp");
if (!fs.existsSync(fonts) || fs.readFileSync(fonts, "utf8") !== fontText) fs.writeFileSync(fonts, fontText);

const sources = [...PARTS.flatMap(p => files(path.join(here, "luau", p, "src"))).filter(f => f.endsWith(".cpp")), path.join(here, "shim.cpp"), texts, fonts];
// An object is named after all that it is made of. The headers change only with the version of Luau.
const digest = parts => parts.reduce((h, p) => h.update(p).update("\0"), createHash("sha256")).digest("hex").slice(0, 32);
const common = digest([ask("--version"), ...flags, ...files(path.join(here, "luau")).filter(f => f.endsWith(".h")).map(f => fs.readFileSync(f))]);
const objects = sources.map(s => ({ source: s, object: path.join(lib, `${path.basename(s, ".cpp")}-${digest([common, path.relative(here, s), fs.readFileSync(s)])}.o`) }));
const missing = objects.filter(o => !fs.existsSync(o.object));
const compile = ({ source, object }) =>
	new Promise(done => {
		const child = spawn(cc, [...flags, "-c", path.relative(here, source), "-o", `${object}.part`], { cwd: here, stdio: "inherit" });
		child.on("error", why => fail(`cannot run ${cc}: ${why.message}`));
		child.on("close", status => {
			if (status !== 0) fail(`${path.relative(here, source)} does not compile`);
			fs.renameSync(`${object}.part`, object);
			done();
		});
	});
const queue = [...missing];
const jobs = Number(process.env.JOBS) || os.availableParallelism();
await Promise.all(Array.from({ length: jobs }, async () => { for (let next; (next = queue.shift()); ) await compile(next); }));

const archive = path.join(lib, isWindows ? "bloodmoon_luau.lib" : "libbloodmoon_luau.a");
if (missing.length > 0 || !fs.existsSync(archive)) {
	const kept = new Set(objects.map(o => path.basename(o.object)));
	for (const f of fs.readdirSync(lib)) if (/\.(o|part)$/.test(f) && !kept.has(f)) fs.rmSync(path.join(lib, f));
	fs.rmSync(archive, { force: true });
	const named = ask("-print-prog-name=llvm-ar");
	const ar = path.isAbsolute(named) ? named : isWindows ? "llvm-ar" : "ar";
	const done = spawnSync(ar, ["rcs", archive, ...objects.map(o => o.object)], { stdio: "inherit" });
	if (done.error || done.status !== 0) fail(`${ar} cannot make ${archive}`);
}
if (process.platform === "linux") {
	// Beside ours, where the linker looks first and finds no shared ones.
	const from = ask("-print-file-name=libstdc++.a");
	if (!path.isAbsolute(from)) fail("there is no libstdc++.a: install libstdc++-dev");
	fs.copyFileSync(from, path.join(lib, "libstdc++.a"));
	// The part of GCC that throws. That of the oldest GCC here, as from GCC 12 on it asks for glibc 2.35.
	const gcc = path.dirname(path.dirname(fs.realpathSync(from)));
	const eh = fs.readdirSync(gcc).sort((a, b) => parseInt(a) - parseInt(b)).map(v => path.join(gcc, v, "libgcc_eh.a")).find(f => fs.existsSync(f));
	if (!eh) fail(`there is no libgcc_eh.a in ${gcc}`);
	fs.copyFileSync(eh, path.join(lib, "libgcc_eh.a"));
}
console.log(`apps/bloodmoon-luau/lib: ${missing.length} of ${sources.length} files compiled`);

const [out] = process.argv.slice(2);
if (out !== undefined) {
	// As `release/npm/build.mjs` does for the compiler.
	const env = { ...process.env };
	if (process.arch === "x64") env.BLOOD_CPU = "x86-64";
	else if (process.platform === "linux") env.BLOOD_CPU = "generic";
	if (isWindows) env.LINK = "libvcruntime.lib";
	const done = spawnSync("blood", ["build", "-o", path.resolve(out)], { cwd: here, env, stdio: "inherit" });
	if (done.error) fail(`cannot run blood: ${done.error.message}`);
	process.exit(done.status ?? 1);
}
