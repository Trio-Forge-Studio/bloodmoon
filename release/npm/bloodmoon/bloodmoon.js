#!/usr/bin/env node
// Runs the program of the package for this system. npm calls that program itself, without this
// file: see `release/npm/README.md`.
"use strict";
const { spawn } = require("node:child_process");

const system = `${process.platform}-${process.arch}`;
const systems = Object.keys(require("./package.json").optionalDependencies);

function stop(why) {
	console.error(`bloodmoon: ${why}`);
	process.exit(1);
}

let program;
const own = systems.find(name => name.endsWith(`/bloodmoon-${system}`));
if (own === undefined) stop(`there is no Bloodmoon for ${system}, only for ${systems.map(name => name.split("/bloodmoon-")[1]).join(", ")}`);
try {
	program = require.resolve(`${own}/${process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon"}`);
} catch {
	// Alpine and others have musl instead, and npm leaves out a package that asks for glibc.
	if (process.platform === "linux" && !process.report.getReport().header.glibcVersionRuntime) stop("this Linux has no glibc, which Bloodmoon needs");
	stop(`${own} is missing. Install again without --omit=optional (or --no-optional), and on this system: node_modules cannot be copied from another`);
}

const args = process.argv.slice(2);
const child = spawn(program, args, { stdio: "inherit" });
// The terminal tells the program of Ctrl+C itself. What is sent to this process alone has to be passed on.
process.on("SIGINT", () => {});
for (const signal of ["SIGTERM", "SIGHUP"]) process.on(signal, () => child.kill(signal));
child.on("error", e => stop(`cannot run ${program}: ${e.message}`));
child.on("exit", (code, signal) => {
	if (signal === null) process.exit(code);
	process.removeAllListeners(signal);
	process.kill(process.pid, signal);
});
