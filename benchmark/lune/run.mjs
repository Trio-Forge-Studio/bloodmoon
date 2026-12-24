// Runs the startup of a built project in Lune, once as the server and once as a client, with the
// stand-ins of startup.luau. Answers `{ server, client }`, each `{ ok, scripts, modules, errors, notes }`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { TOOLS } from "../lib/compilers.mjs";

export const LUNE_VERSION = "0.11.2";

export function lunePath() {
	if (process.env.LUNE) return process.env.LUNE;
	const local = path.join(TOOLS, `lune-${LUNE_VERSION}`, "lune");
	return fs.existsSync(local) ? local : "lune";
}

export function installLune() {
	const dir = path.join(TOOLS, `lune-${LUNE_VERSION}`);
	if (fs.existsSync(path.join(dir, "lune"))) return;
	fs.mkdirSync(dir, { recursive: true });
	const zip = path.join(os.tmpdir(), `lune-${LUNE_VERSION}.zip`);
	const arch = process.arch === "arm64" ? "aarch64" : "x86_64";
	const url = `https://github.com/lune-org/lune/releases/download/v${LUNE_VERSION}/lune-${LUNE_VERSION}-linux-${arch}.zip`;
	spawnSync("curl", ["-fsSL", "-o", zip, url], { stdio: "inherit" });
	spawnSync("unzip", ["-o", zip, "-d", dir], { stdio: "inherit" });
	fs.chmodSync(path.join(dir, "lune"), 0o755);
}

function side(dir, realm) {
	const done = spawnSync(lunePath(), ["run", path.join(import.meta.dirname, "startup.luau"), dir, realm], {
		encoding: "utf8",
		timeout: 120000,
	});
	const last = (done.stdout ?? "").trim().split("\n").at(-1) ?? "";
	try {
		// Lune writes an empty table as {}, not [].
		const result = JSON.parse(last);
		const list = (value) => (Array.isArray(value) ? value : []);
		result.errors = list(result.errors);
		result.notes = list(result.notes);
		return { ...result, error: result.ok ? undefined : result.errors[0] ?? "no script ran" };
	} catch {
		return { ok: false, error: (done.stderr || done.stdout || String(done.error)).trim().split("\n").slice(0, 6).join(" | ") };
	}
}

export function runLune(dir) {
	return { server: side(dir, "server"), client: side(dir, "client") };
}
