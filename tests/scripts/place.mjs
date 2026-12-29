// node tests/scripts/place.mjs [NAME...]
// Writes what Rojo makes of the projects in `tests/fixtures/place`, or only of those named. Each folder there is
// a project, with `default.project.json` in `project/`. Beside that go `made.xml`, the place or the model as
// Rojo builds it, `sourcemap.json` and `all.json`, its sourcemaps without and with what is no script, or
// `refused.txt`, what Rojo says of a project that it refuses. Needs `node tests/reference/rojo/setup.mjs` once.
// `packages/rojo/src/place/files/golden_tests.blood` holds Bloodmoon to them, but for the words of a refusal.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = path.join(import.meta.dirname, "../fixtures");
const rojo = path.join(here, "../reference/rojo/bin", process.platform === "win32" ? "rojo.exe" : "rojo");
if (!fs.existsSync(rojo)) throw new Error("run `node tests/reference/rojo/setup.mjs` first");
const only = process.argv.slice(2);
const work = fs.mkdtempSync(path.join(os.tmpdir(), "place-"));

for (const name of fs.readdirSync(`${here}/place`).sort()) {
	const dir = path.join(here, "place", name);
	if ((only.length > 0 && !only.includes(name)) || !fs.existsSync(`${dir}/project`)) continue;
	const run = (...args) => {
		const done = spawnSync(rojo, ["--color", "never", ...args], { cwd: `${dir}/project`, encoding: "utf8", maxBuffer: 1 << 28 });
		if (done.error) throw done.error;
		return done;
	};
	const put = (file, text) => (text === undefined ? fs.rmSync(`${dir}/${file}`, { force: true }) : fs.writeFileSync(`${dir}/${file}`, text));
	// A model takes any instance, a place only what is in a `DataModel`.
	const config = fs.readdirSync(`${dir}/project`).find(f => /^default\.project\.jsonc?$/.test(f));
	const isPlace = config !== undefined && /"\$className"\s*:\s*"DataModel"/.test(fs.readFileSync(`${dir}/project/${config}`, "utf8"));
	const made = path.join(work, isPlace ? "made.rbxlx" : "made.rbxmx");
	fs.rmSync(made, { force: true });
	const built = run("build", "-o", made);
	const isMade = built.status === 0;
	put("made.xml", isMade ? fs.readFileSync(made) : undefined);
	put("sourcemap.json", isMade ? run("sourcemap").stdout : undefined);
	put("all.json", isMade ? run("sourcemap", "--include-non-scripts").stdout : undefined);
	put("refused.txt", isMade ? undefined : built.stderr.replaceAll(dir, "").replaceAll("\r", "").replace(/'main' \(\d+\)/, "'main'"));
	console.log(`${name}: ${isMade ? "made" : "refused"}`);
}
fs.rmSync(work, { recursive: true });
