// Turns of a machine that also does other work, through a queue script of that machine (`--slot
// PATH`), called as `PATH measure COMMAND...` to run alone, once the running builds have ended, and
// as `PATH build COMMAND...` to run beside other builds. The command here is a shell that holds the
// turn until its input closes, so the turn also ends if this process dies. A turn still waiting is
// killed with its process group when this process ends or is stopped: what the script started to
// wait with would otherwise go on, keeping others out.
import { spawn } from "node:child_process";

const holders = new Set();
const stopAll = () => {
	for (const pid of holders) {
		try {
			process.kill(-pid, "SIGKILL");
		} catch {}
	}
};

export function slots(script, log) {
	if (!script) return async (_kind, _label, fn) => fn();
	process.on("exit", stopAll);
	for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(signal, () => process.exit(1));
	return async (kind, label, fn) => {
		const asked = Date.now();
		const child = spawn(script, [kind, "sh", "-c", "echo ready; exec cat > /dev/null"], { stdio: ["pipe", "pipe", "inherit"], detached: true });
		holders.add(child.pid);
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
			holders.delete(child.pid);
		}
	};
}
