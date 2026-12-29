// node apps/bloodmoon-luau/try.mjs
//
// Builds `bloodmoon-luau` as for a package, tests it and runs it, with times. Fails when something is wrong, also when
// the program asks for a library that the systems it is for may not have.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const here = import.meta.dirname;
const dir = path.join(here, "try");
const program = path.join(dir, process.platform === "win32" ? "bloodmoon-luau.exe" : "bloodmoon-luau");
let bad = 0;
const wrong = what => {
	console.log(`WRONG: ${what}`);
	bad++;
};
const run = (name, args) => {
	const began = performance.now();
	const done = spawnSync(name, args, { cwd: here, encoding: "utf8", maxBuffer: 1 << 28 });
	const said = done.error ? String(done.error) : done.stdout + done.stderr;
	return { status: done.status, out: done.stdout ?? "", said, ms: Math.round(performance.now() - began) };
};
const step = (name, args) => {
	const done = run(name, args);
	console.log(`${done.said.trim().split("\n").slice(-30).join("\n")}\n== ${done.status}, ${done.ms} ms: ${path.basename(name)} ${args.map(a => path.basename(a)).join(" ")}\n`);
	if (done.status !== 0) wrong(`${path.basename(name)} ${args[0]} gives ${done.status}`);
	return done;
};

fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(path.join(dir, "folder/sub"), { recursive: true });
step("blood", ["--version"]);
if (step("node", [path.join(here, "build.mjs"), program]).status !== 0) process.exit(1);
step("node", [path.join(here, "build.mjs"), program]);
step("blood", ["test"]);

fs.writeFileSync(path.join(dir, "job"), "é");
fs.writeFileSync(path.join(dir, "folder/sub/name.luau"), 'return { read = function() return host.read("job") end }');
fs.writeFileSync(path.join(dir, "folder/host.luau"), `
local folder = string.match(host.read("script"), "^(.*)/")
host.vector({ __index = function(v, k) return if k == "Magnitude" then vector.magnitude(v) else nil end })
local ok, why = pcall(function() local t = nil :: any; return t.x end)
host.tell(\`{require("./sub/name").read()} {table.concat(host.list(folder) :: any, " ")} {vector.create(1, 2, 2).Magnitude} {ok}\`)
`);
const first = step(program, [path.join(dir, "folder/host.luau"), path.join(dir, "job")]);
if (first.out !== "é host.luau sub/ 3 false") wrong("the program does not say what it should");
const times = Array.from({ length: 15 }, () => run(program, [path.join(dir, "folder/host.luau"), path.join(dir, "job")]).ms).sort((a, b) => a - b);
console.log(`15 runs: ${times[0]} to ${times[14]} ms, the middle one ${times[7]} ms`);

// What it asks for of the system.
{
	const tool = name => {
		const found = spawnSync(process.env.BLOOD_CC || "clang", [`-print-prog-name=${name}`], { encoding: "utf8" }).stdout?.trim();
		return found || name;
	};
	const ALLOWED = {
		win32: /^(api-ms-win-[\w-]+|ucrtbase|kernel32|ntdll|advapi32|ws2_32|bcrypt|bcryptprimitives|shell32|user32|ole32|dbghelp)\.dll$/i,
		linux: /^(lib(c|m|pthread|dl|rt)\.so\.\d+|ld-linux-[\w-]+\.so\.\d+)$/,
		darwin: /^\/(usr\/lib|System\/Library)\//,
	}[process.platform];
	const said = process.platform === "darwin" ? run("otool", ["-L", program]).out : run(tool("llvm-objdump"), ["-p", program]).out;
	const names = [...said.matchAll(process.platform === "darwin" ? /^\t(\S+)/gm : /^\s*(?:DLL Name:|NEEDED)\s+(\S+)/gm)].map(m => m[1]);
	console.log(`${fs.statSync(program).size} bytes, asks for ${names.join(" ")}`);
	if (names.length === 0) wrong("cannot read which libraries the program asks for");
	for (const name of names) if (!ALLOWED.test(name)) wrong(`the program asks for ${name}`);
	if (process.platform === "linux") {
		const wanted = [...said.matchAll(/GLIBC_(\d+)\.(\d+)/g)].map(m => Number(m[2])).sort((a, b) => b - a);
		console.log(`glibc 2.${wanted[0]} or newer`);
		// The packages are for glibc 2.34 and newer. They are built on Ubuntu 22.04, which has 2.35.
		const own = Number(process.report.getReport().header.glibcVersionRuntime?.split(".")[1]);
		if (wanted[0] > 34) own > 35 ? console.log(`  as this system has 2.${own}: a package has to be built on an older one`) : wrong("the packages are for glibc 2.34 too");
	}
}
console.log(bad === 0 ? "all is well" : `${bad} wrong`);
process.exit(bad === 0 ? 0 : 1);
