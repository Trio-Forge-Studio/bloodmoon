// node release/try_night.mjs
//
// Tries `night.mjs` against a stand-in for GitHub: which nights make the packages, and what becomes of the issue.
import assert from "node:assert";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-night-"));
const SYSTEMS = ["win32-x64", "linux-x64", "linux-arm64", "darwin-arm64"];

/** The jobs of a night. `changed` has `[conclusion, step]` for those that did not go through, without a step when no machine took them. */
function jobs(changed = {}) {
	const job = (name, conclusion, step) => ({ name, conclusion, html_url: `https://log/${name}`, steps: step === null ? [] : [{ name: "Set up job", conclusion: "success" }, ...(step ? [{ name: step, conclusion }] : [])] });
	const all = SYSTEMS.map(s => job(`packages / ${s}`, changed[s]?.[0] ?? "success", changed[s] ? (changed[s][1] ?? null) : undefined));
	const last = Object.keys(changed).length ? job("packages / packages", "skipped", null) : job("packages / packages", "success");
	return [job("did main move", "success"), ...all, last];
}
const GREEN = jobs();
const RED = jobs({ "linux-x64": ["failure", "Run node skills/check.mjs ./bloodmoon"] });
const LATE = jobs({ "win32-x64": ["cancelled", "Build"], "darwin-arm64": ["cancelled"] });
const NO_MAC = jobs({ "darwin-arm64": ["cancelled"] });
/** A night that was left out. */
const NONE = [{ name: "did main move", conclusion: "success", steps: [{}] }, { name: "packages", conclusion: "skipped", steps: [] }];

/** Runs `what` for a commit, with `nights` as `[sha, jobs, conclusion]`, the newest first. The first is the run itself. */
async function night(what, nights, { issues = [], event = "schedule", ref = "refs/heads/main" } = {}) {
	const wrote = [];
	const server = http.createServer(async (ask, answer) => {
		let body = "";
		for await (const part of ask) body += part;
		const at = ask.url.replace("/repos/some/where/", "");
		const give = value => answer.end(JSON.stringify(value));
		if (ask.method !== "GET") {
			wrote.push([ask.method, at, JSON.parse(body)]);
			return give({});
		}
		const run = /^actions\/runs\/(\d+)\/jobs/.exec(at);
		if (run) return give({ jobs: nights[Number(run[1])][1] });
		if (at.startsWith("actions/workflows/nightly.yml/runs")) return give({ workflow_runs: nights.map(([head_sha, , conclusion = "success"], id) => ({ id, head_sha, conclusion })) });
		if (at.startsWith("issues?")) return give(issues);
		if (at.startsWith("compare/")) return give({ total_commits: 2, commits: [{ sha: "1".repeat(40), commit: { message: "Older" } }, { sha: "2".repeat(40), commit: { message: "Newer for @someone (#7)\n\nMore" } }] });
		answer.statusCode = 404;
		give({});
	});
	await new Promise(done => server.listen(0, "127.0.0.1", done));
	const output = path.join(temp, "output");
	fs.writeFileSync(output, "");
	const env = { ...process.env, GITHUB_API_URL: `http://127.0.0.1:${server.address().port}`, GITHUB_SERVER_URL: "https://site", GITHUB_REPOSITORY: "some/where", GITHUB_SHA: nights[0][0], GITHUB_REF: ref, GITHUB_RUN_ID: "0", GITHUB_EVENT_NAME: event, GITHUB_TOKEN: "nothing", GITHUB_OUTPUT: output };
	delete env.GITHUB_STEP_SUMMARY;
	const child = spawn(process.execPath, [path.join(import.meta.dirname, "night.mjs"), what], { env });
	let said = "";
	for (const from of [child.stdout, child.stderr]) from.on("data", text => (said += text));
	const code = await new Promise(done => child.on("close", done));
	server.close();
	return { code, said, wrote, output: fs.readFileSync(output, "utf8") };
}
const builds = async (nights, more) => (await night("plan", nights, more)).output;

try {
	// The same commit is not made twice, but for one whose answer nobody has.
	assert.equal(await builds([["b", []], ["a", GREEN]]), "build=true\n");
	assert.equal(await builds([["a", []]]), "build=true\n");
	assert.equal(await builds([["a", []], ["a", GREEN]]), "build=false\n");
	assert.equal(await builds([["a", []], ["a", RED, "failure"]]), "build=false\n");
	assert.equal(await builds([["a", []], ["a", NONE], ["a", RED, "failure"]]), "build=false\n");
	assert.equal(await builds([["a", []], ["a", NO_MAC, "failure"], ["b", GREEN]]), "build=true\n");
	assert.equal(await builds([["a", []], ["a", LATE, "cancelled"]]), "build=true\n");
	assert.equal(await builds([["a", []], ["a", GREEN]], { event: "workflow_dispatch" }), "build=true\n");

	let went = await night("answer", [["a", GREEN]]);
	assert.deepEqual([went.code, went.wrote], [0, []], went.said);

	// Red: a new issue, with the step and the commits since the last green night, in which no name or number reaches anybody.
	went = await night("answer", [["a", RED], ["c", NONE], ["c", NO_MAC, "failure"], ["b", GREEN], ["d", GREEN]]);
	assert.equal(went.code, 1);
	assert.equal(went.wrote.length, 1);
	const [method, at, { title, body }] = went.wrote[0];
	assert.deepEqual([method, at], ["POST", "issues"]);
	assert.match(body, /\*\*linux-x64\*\* at the step "Run node skills\/check\.mjs \.\/bloodmoon": \[log\]/);
	assert.match(body, /compare\/b\.\.\.a/);
	assert.match(body, /~~~~text\n222222222 Newer for @someone \(#7\)\n111111111 Older\n~~~~/);

	// Red again: a line in the open one. What ran out of time is red too, whatever the Mac.
	const issues = [{ number: 3, title, pull_request: {} }, { number: 4, title: "Another" }, { number: 5, title }];
	went = await night("answer", [["a", LATE], ["b", RED, "failure"]], { issues });
	assert.deepEqual(went.wrote.map(w => w.slice(0, 2)), [["POST", "issues/5/comments"]]);
	assert.match(went.wrote[0][2].body, /\*\*win32-x64\*\* at the step "Build", which did not end in time[^]*Not known for darwin-arm64[^]*No night before was green/);

	// Without a Mac nobody knows: not green, and nothing said in the issue.
	went = await night("answer", [["a", NO_MAC], ["b", GREEN]], { issues });
	assert.deepEqual([went.code, went.wrote], [1, []]);
	assert.match(went.said, /^Not known for darwin-arm64: GitHub had no machine/);

	went = await night("answer", [["a", GREEN], ["b", RED, "failure"]], { issues });
	assert.equal(went.code, 0);
	assert.deepEqual(went.wrote.map(w => w.slice(0, 2)), [["POST", "issues/5/comments"], ["PATCH", "issues/5"]]);
	assert.equal(went.wrote[1][2].state, "closed");

	// A branch, by hand, says it on its own page only.
	went = await night("answer", [["a", RED]], { issues, ref: "refs/heads/mine", event: "workflow_dispatch" });
	assert.deepEqual([went.code, went.wrote], [1, []]);
	console.log("night.mjs knows green, red and not known, and keeps one issue");
} finally {
	fs.rmSync(temp, { recursive: true, force: true });
}
