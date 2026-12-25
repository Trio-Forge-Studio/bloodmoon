// node npm/release.mjs check VERSION   may this commit of main go out as VERSION? Reads, changes nothing
// node npm/release.mjs publish DIR     publishes the packages that `pack.mjs --release` made in DIR
//
// `.github/workflows/release.yml` runs both: npm trusts that workflow, so there is no token here, and
// npm notes with each package which commit and which run it is from. `$npm_config_registry` names another
// registry, for `try_release.mjs`.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const repo = path.join(import.meta.dirname, "..");
const registry = (process.env.npm_config_registry ?? "https://registry.npmjs.org/").replace(/\/?$/, "/");
const MAIN = "bloodmoon";
const PACKAGES = ["win32-x64", "linux-x64", "linux-arm64", "darwin-arm64"].map(s => `@rofoundry/bloodmoon-${s}`).concat(MAIN);
/** What the rule on `main` asks for: the jobs of `checks.yml`. */
const JOBS = ["blood check, lint, test", "same as roblox-ts", "Windows"];

function stop(why) {
	console.error(`release: ${why}`);
	process.exit(1);
}

/** What the registry has at `at`, or undefined when it has nothing there. */
async function ask(at) {
	const answer = await fetch(registry + at, { headers: { "cache-control": "no-cache" } });
	if (answer.status === 404) return undefined;
	if (!answer.ok) stop(`${registry}${at} answers ${answer.status}`);
	return answer.json();
}

async function check(version) {
	if (!/^\d+\.\d+\.\d+(-[a-z]+\.\d+)?$/.test(version ?? "")) stop(`${version} is no version such as 0.1.0-alpha.2`);
	const read = file => fs.readFileSync(path.join(repo, file), "utf8");
	if (!read("package.blood").includes(`    version: "${version}"\n`)) stop(`package.blood has another version than ${version}`);
	if (!read("main.blood").includes(`const VERSION: str = "${version} (`)) stop(`main.blood has another version than ${version}`);
	const news = read("CHANGELOG.md").split(/^## /m).find(part => part.split("\n")[0].trim() === version);
	if (!news || news.split("\n").slice(1).join("").trim() === "") stop(`CHANGELOG.md does not say what is new in ${version}`);

	const { GITHUB_REPOSITORY: on, GITHUB_SHA: commit, GITHUB_REF: ref, GITHUB_TOKEN: token } = process.env;
	if (ref !== "refs/heads/main") stop(`a release is made from main, not from ${ref}`);
	const answer = await fetch(`https://api.github.com/repos/${on}/commits/${commit}/check-runs?per_page=100`, { headers: { authorization: `Bearer ${token}` } });
	if (!answer.ok) stop(`GitHub answers ${answer.status} when asked for the checks of ${commit}`);
	const runs = (await answer.json()).check_runs.filter(r => r.app.slug === "github-actions");
	for (const job of JOBS) {
		const last = runs.filter(r => r.name === job).sort((a, b) => b.id - a.id)[0];
		if (last?.conclusion !== "success") stop(`"${job}" is not green on ${commit}, but ${last ? (last.conclusion ?? last.status) : "missing"}`);
	}

	for (const name of PACKAGES) {
		if (!(await ask(name))) stop(`${name} is not on npm yet, and npm trusts a workflow only for a package that is: publish its first version by hand`);
		if (!(await ask(`${name}/${version}`))) continue;
		stop(name === MAIN ? `${version} is out already` : `a part of ${version} is out already: run the failed job of its run again, or take a new version`);
	}
	console.log(`release: ${commit} can go out as ${version}`);
}

/** The tag of a version. npm gives the first one `latest` anyway, so until there is a stable version, the newest has it. */
async function tagOf(version) {
	if (!version.includes("-")) return "latest";
	const versions = Object.keys((await ask(MAIN))?.versions ?? {});
	return versions.some(v => !v.includes("-")) ? version.split("-")[1].split(".")[0] : "latest";
}

async function publish(dir) {
	const found = new Map();
	for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".tgz"))) {
		const manifest = JSON.parse(execFileSync("tar", ["-xzOf", file, "package/package.json"], { cwd: dir, encoding: "utf8" }));
		found.set(manifest.name, { file, manifest, shasum: crypto.createHash("sha1").update(fs.readFileSync(path.join(dir, file))).digest("hex") });
	}
	if (found.size !== PACKAGES.length || !PACKAGES.every(n => found.has(n))) stop(`${dir} has ${[...found.keys()].join(", ") || "nothing"}, not ${PACKAGES.join(", ")}`);
	const { version } = found.get(MAIN).manifest;
	for (const [name, { manifest }] of found) {
		if (manifest.private) stop(`${name} is private: pack it with --release`);
		if (manifest.version !== version) stop(`${name} is ${manifest.version}, not ${version}`);
	}
	const tag = await tagOf(version);
	// `bloodmoon` last: nobody can install it before its programs are there.
	for (const name of PACKAGES) {
		const { file, shasum } = found.get(name);
		const there = await ask(`${name}/${version}`);
		if (there && there.dist.shasum !== shasum) stop(`${name} ${version} is out already, and is another file`);
		if (there) {
			console.log(`release: ${name} ${version} is out already, the same file`);
			continue;
		}
		const done = spawnSync("npm", ["publish", `./${file}`, "--tag", tag, "--access", "public", "--registry", registry], { cwd: dir, stdio: "inherit", shell: process.platform === "win32" });
		if (done.status !== 0) stop(`${name} did not go out. Run this job again: it goes on here`);
	}
	console.log(`release: ${version} is out, tagged ${tag}`);
}

const [what, value] = process.argv.slice(2);
if (what === "check") await check(value);
else if (what === "publish" && value) await publish(path.resolve(value));
else {
	console.error("usage: node npm/release.mjs check VERSION | publish DIR");
	process.exit(2);
}
