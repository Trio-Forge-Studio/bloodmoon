// node release/night.mjs plan      does this night have to make the packages, or has it been seen already what comes of this commit?
// node release/night.mjs answer    what came of it, once they are made: opens, continues or closes the issue
//
// Only `.github/workflows/nightly.yml` runs this. It keeps nothing between two nights: what came of the ones before is read from their
// jobs. `try_night.mjs` tries it against a stand-in for GitHub.
import fs from "node:fs";

const { GITHUB_API_URL: api = "https://api.github.com", GITHUB_REPOSITORY: repo, GITHUB_SHA: commit, GITHUB_REF: ref, GITHUB_RUN_ID: run, GITHUB_TOKEN: token } = process.env;
const { GITHUB_SERVER_URL: site = "https://github.com", GITHUB_EVENT_NAME: event, GITHUB_STEP_SUMMARY: summary, GITHUB_OUTPUT: output } = process.env;
const TITLE = "The packages of main do not build";
/** What GitHub calls the user that a workflow writes as. */
const OURS = "github-actions[bot]";
/** The job of `nightly.yml` that calls `packages.yml`: its jobs have this before their names. */
const CALLED = "packages / ";
const page = id => `${site}/${repo}/actions/runs/${id}`;
const short = sha => sha.slice(0, 9);

async function ask(at, method = "GET", body = undefined) {
	const headers = { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" };
	const answer = await fetch(`${api}/repos/${repo}/${at}`, { method, headers, body: body && JSON.stringify(body) });
	if (!answer.ok) throw new Error(`GitHub answers ${answer.status} to ${method} ${at}: ${await answer.text()}`);
	return answer.json();
}

/**
 * What came of the packages in a run: "green", "red" with the steps that failed, "unknown", or "none" when it did not make any.
 * A job that no machine took has no steps, and says nothing about the program. One that ran out of time does.
 */
async function resultOf(id) {
	const jobs = (await ask(`actions/runs/${id}/jobs?per_page=100`)).jobs.filter(job => job.name.startsWith(CALLED));
	const failed = [], missing = [];
	for (const job of jobs) {
		const name = job.name.slice(CALLED.length);
		if (job.conclusion === "success" || job.conclusion === "skipped") continue;
		if (!job.steps?.length) missing.push(name);
		else {
			const step = job.steps.find(s => s.conclusion !== "success" && s.conclusion !== "skipped");
			failed.push({ name, step: step?.name ?? "a step that GitHub does not name", late: job.conclusion === "cancelled", url: job.html_url });
		}
	}
	const made = jobs.some(job => job.name === `${CALLED}packages` && job.conclusion === "success");
	const kind = failed.length ? "red" : made ? "green" : jobs.some(job => job.conclusion !== "skipped") ? "unknown" : "none";
	return { kind, failed, missing };
}

/** The nights of `main` before this one, the newest first, with what came of them. */
async function* before() {
	const { workflow_runs: runs } = await ask("actions/workflows/nightly.yml/runs?branch=main&status=completed&per_page=100");
	for (const { id, head_sha: sha, conclusion } of runs) {
		if (String(id) === run) continue;
		// Somebody stopped it: its jobs look like those that ran out of time.
		yield { id, sha, ...(conclusion === "cancelled" ? { kind: "unknown" } : await resultOf(id)) };
	}
}

/** Says it in the log and on the page of the run. */
function say(text) {
	console.log(text);
	if (summary) fs.appendFileSync(summary, `${text}\n`);
}

async function plan() {
	let build = true;
	if (event === "schedule") {
		for await (const night of before()) {
			if (night.sha !== commit) break;
			if (night.kind !== "red" && night.kind !== "green") continue;
			say(`main has not moved since ${page(night.id)}, which was ${night.kind}. Nothing to do.`);
			build = false;
			break;
		}
	}
	fs.appendFileSync(output, `build=${build}\n`);
}

/** The commits since the last night that was green. In a block of code, so that no `@name` or `#1` in a title reaches anybody. */
async function since() {
	let good;
	for await (const night of before()) {
		if (night.kind === "green") {
			good = night.sha;
			break;
		}
	}
	if (!good) return "No night before was green.";
	if (good === commit) return `The same commit was green in a night before.`;
	const { commits, total_commits: all } = await ask(`compare/${good}...${commit}`);
	const lines = commits.slice(-60).reverse().map(c => `${short(c.sha)} ${c.commit.message.split("\n")[0]}`);
	const more = all > lines.length ? `\n… and ${all - lines.length} before these` : "";
	return `[Since the last green night](${site}/${repo}/compare/${good}...${commit}), the newest first:\n\n~~~~text\n${lines.join("\n")}${more}\n~~~~`;
}

async function answer() {
	const { kind, failed, missing } = await resultOf(run);
	const none = missing.length ? `Not known for ${missing.join(", ")}: GitHub had no machine.` : "";
	if (kind === "green") say(`Green: the packages of ${short(commit)} build and run on all four systems.`);
	else if (kind === "red") say(`Red: ${failed.map(f => `${f.name} at "${f.step}"`).join(", ")}. ${none}`);
	else say(`${none || "Not known: the packages were not made."} That says nothing about the program. The next night tries again.`);
	// A branch is somebody's own affair.
	if (ref === "refs/heads/main" && kind !== "unknown" && kind !== "none") {
		const issues = await ask(`issues?state=open&creator=${encodeURIComponent(OURS)}&per_page=100`);
		const open = issues.find(issue => issue.title === TITLE && !issue.pull_request);
		if (kind === "red") {
			const steps = failed.map(f => `- **${f.name}** at the step "${f.step}"${f.late ? ", which did not end in time" : ""}: [log](${f.url})`);
			const text = `The packages of ${commit} did not build as for a release, in [this run](${page(run)}):\n\n${steps.join("\n")}\n\n${none ? `${none}\n\n` : ""}${await since()}`;
			if (open) await ask(`issues/${open.number}/comments`, "POST", { body: text });
			else await ask("issues", "POST", { title: TITLE, body: `${text}\n\nA release would stop there too. This closes by itself after a night in which they build.` });
		} else if (open) {
			await ask(`issues/${open.number}/comments`, "POST", { body: `They build again, with ${commit}: [the run](${page(run)}).` });
			await ask(`issues/${open.number}`, "PATCH", { state: "closed", state_reason: "completed" });
		}
	}
	if (kind !== "green") process.exitCode = 1;
}

const what = process.argv[2];
if (what === "plan") await plan();
else if (what === "answer") await answer();
else {
	console.error("usage: node release/night.mjs plan | answer");
	process.exit(2);
}
