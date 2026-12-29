// node tests/reference/rojo/setup.mjs
// Fetches what the scripts here compare with: the released Rojo of `pin.mjs`, as a program, and the
// source of rbx-dom, which is under the MIT license and has the formats and the database.
// Rojo itself is under MPL-2.0, and Bloodmoon is not: its source is not fetched, and nobody who
// works on `place/` or `serve/` copies or translates it. What it does is seen by running it.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { ARCHIVES, RBX_DOM, ROJO } from "./pin.mjs";

const here = import.meta.dirname;
const git = (...args) => execFileSync("git", ["-C", `${here}/rbx-dom`, ...args], { stdio: "inherit" });

const [system, sum] = ARCHIVES[`${process.platform}-${process.arch}`] ?? [];
if (!system) throw new Error(`Rojo has no release for ${process.platform}-${process.arch}`);
fs.mkdirSync(`${here}/bin`, { recursive: true });
const stamp = `${here}/bin/version`;
if (!fs.existsSync(stamp) || fs.readFileSync(stamp, "utf8") !== ROJO) {
	const url = `https://github.com/rojo-rbx/rojo/releases/download/v${ROJO}/rojo-${ROJO}-${system}.zip`;
	const got = await fetch(url);
	if (!got.ok) throw new Error(`${url}: ${got.status}`);
	const bytes = Buffer.from(await got.arrayBuffer());
	const is = crypto.createHash("sha256").update(bytes).digest("hex");
	if (is !== sum) throw new Error(`${url} has SHA-256 ${is}, not ${sum}`);
	fs.writeFileSync(`${here}/bin/rojo.zip`, bytes);
	// `tar` of Windows and macOS reads zip, that of Linux does not.
	const [tool, args] = process.platform === "linux" ? ["python3", ["-I", "-m", "zipfile", "-e", "rojo.zip", "."]] : ["tar", ["-xf", "rojo.zip"]];
	execFileSync(tool, args, { cwd: `${here}/bin`, stdio: "inherit" });
	fs.rmSync(`${here}/bin/rojo.zip`);
	if (process.platform !== "win32") fs.chmodSync(`${here}/bin/rojo`, 0o755);
	fs.writeFileSync(stamp, ROJO);
}
if (!fs.existsSync(`${here}/rbx-dom/.git`)) {
	fs.mkdirSync(`${here}/rbx-dom`, { recursive: true });
	git("init", "-q");
	git("remote", "add", "origin", "https://github.com/rojo-rbx/rbx-dom.git");
}
git("fetch", "-q", "--depth", "1", "origin", RBX_DOM);
git("checkout", "-q", "--force", "FETCH_HEAD");
git("submodule", "update", "-q", "--init", "--depth", "1");
console.log(`Rojo ${ROJO} and rbx-dom ${RBX_DOM.slice(0, 7)} are in ${path.relative(process.cwd(), here) || "."}`);
