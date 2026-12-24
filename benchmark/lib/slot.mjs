// Turns of a machine shared with other threads, through their script (`--slot PATH`, e.g.
// ~/dev/bm-slot.sh): `measure` waits for the running builds and keeps new ones out, `build` runs
// beside other builds. The script runs a shell that holds the turn until its input closes, so the
// turn also ends if this process dies.
import { spawn } from "node:child_process";

export function slots(script, log) {
	if (!script) return async (_kind, _label, fn) => fn();
	return async (kind, label, fn) => {
		const asked = Date.now();
		const child = spawn(script, [kind, "sh", "-c", "echo ready; exec cat > /dev/null"], { stdio: ["pipe", "pipe", "inherit"] });
		const ended = new Promise(resolve => {
			child.once("exit", resolve);
			child.once("error", resolve);
		});
		const ready = new Promise(resolve => child.stdout.once("data", () => resolve(true)));
		if (!(await Promise.race([ready, ended.then(() => false)]))) throw new Error(`${script} ${kind} ended before its turn`);
		const waited = (Date.now() - asked) / 1000;
		if (waited >= 1) log(`  (waited ${waited.toFixed(0)} s for a ${kind} turn: ${label})`);
		try {
			return await fn();
		} finally {
			child.stdin.end();
			await ended;
		}
	};
}
