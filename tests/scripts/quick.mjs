// What to run before each push: most often seconds, where the first job of GitHub takes minutes.
//
//   node tests/scripts/quick.mjs          the names at the root, the line for the changelog, `blood check` and `blood lint`
//   node tests/scripts/quick.mjs --root   only the names at the root, without Blood
//
// Blood keeps what it found out, so after an edit it takes about 10 s. In a new checkout, after a change of what everything
// uses, and now and then for no reason we know, it goes through the whole program: 2 to 3 minutes and 5 GB of memory. It runs no
// test: GitHub does, for a pull request at each push, and for a branch without one by `gh workflow run checks.yml --ref BRANCH`.
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";

const root = path.join(import.meta.dirname, "../..");

/** All that may stand at the root. A new name needs a reason, and its line here. */
const AT_ROOT = [
	".gitattributes", ".github", ".gitignore", "AGENTS.md", "CHANGELOG.md", "CONTRIBUTING.md", "LICENSE", "README.md", "SECURITY.md",
	"THIRD_PARTY_NOTICES.md", "apps", "benchmark", "docs", "package.lock", "packages", "release", "skills", "tests", "workspace.blood",
];

/** The names at the root that git has, or would take with `git add .`, and that are not in the list. */
function newAtRoot() {
	const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
	return [...new Set(files.split("\0").filter(Boolean).map(f => f.split("/")[0]))].filter(name => !AT_ROOT.includes(name));
}

const wrong = newAtRoot();
if (wrong.length > 0) {
	console.error(`New at the root: ${wrong.join(", ")}. "Where things go" in AGENTS.md says where it belongs.`);
	process.exit(1);
}
if (process.argv.includes("--root")) process.exit(0);

/** What a command said, without the advice of `blood lint`, which refuses nothing and goes on for pages. */
const told = text => text.split("\n").filter(line => !line.includes(": advice lint[")).join("\n").trim();

for (const [command, ...args] of [[process.execPath, "release/changes.mjs", "--check"], ["blood", "check"], ["blood", "lint"]]) {
	const name = [path.basename(command), ...args].join(" ");
	const { status, error, stdout, stderr } = spawnSync(command, args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
	if (status === 0) continue;
	console.error(`${error ? error.message : told(`${stdout}\n${stderr}`)}\n\nNot ready to push: ${name}`);
	process.exit(1);
}
console.log("Ready to push: nothing new at the root, and the changelog, blood check and blood lint are right. The tests run at GitHub.");
