// node release/npm/try_release.mjs
//
// Publishes a release to a registry on this machine, with files in the place of the programs, and
// stops it halfway: `release.mjs publish` must go on, and never put out a second file as the same
// version. `release.mjs check` must know a commit whose checks are green. With `--hand`, on Windows, it does
// the first release with `first-release.ps1` too.
import assert from "node:assert";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { serve } from "./registry.mjs";

const here = import.meta.dirname;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-release-"));
const SYSTEMS = ["win32-x64", "linux-x64", "linux-arm64", "darwin-arm64"];
const ORDER = [...SYSTEMS.map(s => `@rofoundry/bloodmoon-${s}`), "bloodmoon"];

/** Runs a program with `at` as npm's registry. The registry answers meanwhile. */
function run(program, args, at, input = "", more = {}) {
	const rc = path.join(temp, "npmrc");
	fs.writeFileSync(rc, `registry=${at.url}\n//${new URL(at.url).host}/:_authToken=nothing\n`);
	const env = { ...process.env, npm_config_registry: at.url, npm_config_userconfig: rc, npm_config_cache: path.join(temp, "cache"), npm_config_update_notifier: "false", ...more };
	// Not in GitHub's words, so that npm does not ask GitHub who it is.
	delete env.GITHUB_ACTIONS;
	return new Promise(done => {
		const child = spawn(program, args, { env });
		let said = "";
		for (const from of [child.stdout, child.stderr]) from.on("data", text => (said += text));
		child.stdin.end(input);
		child.on("close", status => done({ status, said }));
	});
}

/** Packs a release whose programs are `text`. */
async function pack(name, text) {
	const out = path.join(temp, name);
	const program = path.join(temp, "program");
	fs.writeFileSync(program, text);
	for (const beside of ["bloodmoon-luau", "bloodmoon-luau.exe"]) fs.writeFileSync(path.join(temp, beside), text);
	const { status, said } = await run(process.execPath, [path.join(here, "pack.mjs"), "--release", "--out", out, ...SYSTEMS.map(s => `${s}=${program}`)], { url: "http://127.0.0.1:9/" });
	assert.equal(status, 0, said);
	return out;
}

const publish = (dir, at, more) => run(process.execPath, [path.join(here, "release.mjs"), "publish", dir], at, "", more);
const servers = [];
const registry = async () => (servers.push(await serve()), servers.at(-1));

try {
	const one = await pack("one", "one");
	const other = await pack("other", "other");

	const at = await registry();
	at.refuse(ORDER[2]);
	let went = await publish(one, at);
	assert.equal(went.status, 1, went.said);
	assert.deepEqual([...at.packages.keys()], ORDER.slice(0, 2), "it stops at the one that is refused");
	at.allow(ORDER[2]);
	went = await publish(other, at);
	assert.equal(went.status, 1, went.said);
	assert.match(went.said, /is another file/);
	assert.equal(at.packages.size, 2, "nothing of another build is added");
	went = await publish(one, at);
	assert.equal(went.status, 0, went.said);
	assert.deepEqual([...at.packages.keys()], ORDER, "the programs first");
	const [version] = Object.keys(at.packages.get("bloodmoon").versions);
	assert.deepEqual(at.packages.get("bloodmoon")["dist-tags"], { latest: version });
	went = await publish(one, at);
	assert.equal(went.status, 0, "again, with all of it there");
	console.log(`release: goes on after a stop, and is ${version}, latest`);

	const slow = await registry();
	slow.hold("bloodmoon");
	went = await publish(one, slow, { RELEASE_WAIT: "2" });
	assert.equal(went.status, 1, went.said);
	assert.match(went.said, /does not serve bloodmoon yet/);
	assert.doesNotMatch(went.said, /is out, tagged/);
	const again = publish(one, slow, { RELEASE_WAIT: "600" });
	slow.show("bloodmoon");
	went = await again;
	assert.equal(went.status, 0, went.said);
	const late = await registry();
	late.hold(ORDER[1]);
	const waits = publish(one, late, { RELEASE_WAIT: "30" });
	while (late.packages.size < SYSTEMS.length) await new Promise(done => setTimeout(done, 50));
	await new Promise(done => setTimeout(done, 1000));
	assert.ok(!late.packages.has("bloodmoon"), "nobody can install it while a program is missing");
	late.show(ORDER[1]);
	went = await waits;
	assert.equal(went.status, 0, went.said);
	assert.match(went.said, /Waiting until it serves them[^]*serves @rofoundry\/bloodmoon-linux-x64 [^]*serves bloodmoon [^]*is out, tagged latest/);
	const never = await registry();
	never.hold(ORDER[1]);
	went = await publish(one, never, { RELEASE_WAIT: "2" });
	assert.equal(went.status, 1, went.said);
	assert.match(went.said, /does not serve @rofoundry\/bloodmoon-linux-x64 yet, so bloodmoon is not sent/);
	assert.deepEqual([...never.packages.keys()], SYSTEMS.map(s => `@rofoundry/bloodmoon-${s}`));
	const listed = await registry();
	listed.holdFile(ORDER[1]);
	went = await publish(one, listed, { RELEASE_WAIT: "2" });
	assert.equal(went.status, 1, went.said);
	assert.match(went.said, /does not serve @rofoundry\/bloodmoon-linux-x64 yet/, "it is listed, but its file is missing");
	assert.ok(!listed.packages.has("bloodmoon"));
	listed.showFile(ORDER[1]);
	went = await publish(one, listed);
	assert.equal(went.status, 0, went.said);
	console.log("release: says that a version is out only when the registry serves it");

	const later = await registry();
	later.packages.set("bloodmoon", { name: "bloodmoon", "dist-tags": { latest: "0.0.1" }, versions: { "0.0.1": {} } });
	went = await publish(one, later);
	assert.equal(went.status, 0, went.said);
	assert.deepEqual(later.packages.get("bloodmoon")["dist-tags"], { latest: "0.0.1", alpha: version });
	console.log("release: leaves latest to a stable version");

	// GitHub's list of the checks of a commit, the oldest first. A push to `main` skips what the queue has done.
	const JOBS = ["blood check, lint, test", "same as roblox-ts", "Windows"];
	let checked = [];
	const github = http.createServer((ask, answer) => {
		const app = { slug: "github-actions" };
		answer.end(JSON.stringify({ check_runs: checked.map(([name, conclusion], id) => ({ id, name, conclusion, status: conclusion ? "completed" : "in_progress", app })) }));
	});
	await new Promise(done => github.listen(0, "127.0.0.1", done));
	servers.push(github);
	const before = await registry();
	for (const name of ORDER) before.packages.set(name, { name, "dist-tags": { latest: "0.0.1" }, versions: { "0.0.1": {} } });
	const may = checks => {
		checked = checks;
		const env = { GITHUB_API_URL: `http://127.0.0.1:${github.address().port}`, GITHUB_REPOSITORY: "some/where", GITHUB_SHA: "abc", GITHUB_REF: "refs/heads/main", GITHUB_TOKEN: "nothing" };
		return run(process.execPath, [path.join(here, "release.mjs"), "check", version], before, "", env);
	};
	const green = JOBS.map(job => [job, "success"]);
	const skipped = [[JOBS[0], "skipped"], [JOBS[1], "success"], [JOBS[2], "skipped"]];
	for (const checks of [green, [...green, ...skipped], [...skipped, ...green], [[JOBS[2], "failure"], ...green]]) {
		went = await may(checks);
		assert.equal(went.status, 0, went.said);
	}
	for (const [checks, says] of [
		[skipped, /"blood check, lint, test" is not green on abc, but skipped/],
		[green.slice(0, 2), /"Windows" is not green on abc, but missing/],
		[[...green, [JOBS[2], "failure"], ...skipped], /"Windows" is not green on abc, but failure/],
		[[...green, [JOBS[2], "cancelled"]], /"Windows" is not green on abc, but cancelled/],
		[[...green, [JOBS[1], null]], /"same as roblox-ts" is not green on abc, but in_progress/],
	]) {
		went = await may(checks);
		assert.equal(went.status, 1, went.said);
		assert.match(went.said, says);
	}
	console.log("release: takes a commit whose checks are green, whatever is skipped beside them");

	if (process.argv.includes("--hand")) {
		for (const shell of ["powershell", "pwsh"]) {
			const hand = await registry();
			const go = (...more) => run(shell, ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", path.join(here, "first-release.ps1"), "0", "-Registry", hand.url, "-From", one, ...more], hand, "yes\nyes\n");
			went = await go("-DryRun");
			assert.equal(went.status, 0, went.said);
			assert.equal(hand.packages.size, 0, "a dry run publishes nothing");
			hand.refuse(ORDER[3]);
			went = await go();
			assert.equal(went.status, 1, went.said);
			assert.equal(hand.packages.size, 3, went.said);
			hand.allow(ORDER[3]);
			went = await go();
			console.log(went.said);
			assert.equal(went.status, 0, went.said);
			assert.deepEqual([...hand.packages.keys()], ORDER);
			assert.deepEqual([...hand.trusted.keys()], ORDER);
			went = await go();
			assert.equal(went.status, 0, went.said);
			assert.match(went.said, /On npm already/);
			console.log(`release: first-release.ps1 does it in ${shell}`);
		}
	}
} finally {
	for (const s of servers) s.close();
	fs.rmSync(temp, { recursive: true, force: true });
}
