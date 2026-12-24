// node npm/build.mjs OUT
//
// Builds the program that goes into the npm package of this system, as OUT. It has to run on any
// machine of that system, not only on one like this:
// - For x64 and Linux arm64 it uses no instruction that some processors do not have. This costs
//   nothing that can be measured.
// - On Windows it brings the part of Microsoft's C library that Windows does not have itself.
import { spawnSync } from "node:child_process";

const [out] = process.argv.slice(2);
if (out === undefined) {
	console.error("usage: node npm/build.mjs OUT");
	process.exit(2);
}
const env = { ...process.env };
// Every Mac with arm64 has what Blood asks for.
if (process.arch === "x64") env.BLOOD_CPU = "x86-64";
else if (process.platform === "linux") env.BLOOD_CPU = "generic";
// The linker puts this before what Blood names, so that it finds this library before the one that
// asks for VCRUNTIME140.dll. The rest of the C library is a part of Windows since 10.
if (process.platform === "win32") env.LINK = "libvcruntime.lib";
const done = spawnSync("blood", ["build", "-o", out], { env, stdio: "inherit" });
if (done.error) throw done.error;
process.exit(done.status ?? 1);
