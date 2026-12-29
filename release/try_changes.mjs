// node release/try_changes.mjs
//
// Tries `changes.mjs` on a small CHANGELOG.md in a temporary folder: what it refuses, and what it makes of files whose names,
// headings and line ends are in any order.
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-changes-"));
const folder = path.join(temp, "release/changes"), log = path.join(temp, "CHANGELOG.md");
const OLD = "## 0.1.0-alpha.1\n\n### New\n\n- The first.\n";
const EMPTY = "# Changelog\n\n## Unreleased\n\n<!-- Nothing here. -->\n\n";

/** What `changes.mjs` does with `args`, for a changelog and the files by their names. */
function run(args, changelog, files = {}) {
	fs.rmSync(temp, { recursive: true, force: true });
	fs.mkdirSync(folder, { recursive: true });
	fs.writeFileSync(log, changelog);
	fs.writeFileSync(path.join(folder, "README.md"), "# How to\n\nThis one stays, and is not read.\n");
	for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(folder, name), text);
	const done = spawnSync(process.execPath, [path.join(import.meta.dirname, "changes.mjs"), ...args, "--in", temp], { encoding: "utf8" });
	return { code: done.status, said: done.stdout + done.stderr };
}
/** `text` in a file must be refused, with `why`, and nothing may be written. */
function refused(text, why, name = "a.md", changelog = EMPTY + OLD) {
	for (const args of [["--check"], ["0.1.0-alpha.2"]]) {
		const { code, said } = run(args, changelog, text === undefined ? {} : { [name]: text });
		assert.equal(code, 1, `taken: ${text}`);
		assert.match(said, why);
		assert.equal(fs.readFileSync(log, "utf8"), changelog);
	}
}

try {
	refused("", /a\.md: it is empty/);
	refused("- No heading.\n", /a\.md:1: this stands above the first heading/);
	refused("### Repaired\n\n- A.\n", /a\.md:1: no heading of the changelog: "### Repaired"[^]*### Fixed/);
	refused("#### Names\n\n- A.\n", /"#### Names" belongs under "### Fixed"/);
	refused("### New\n\n#### Names\n\n- A.\n", /"#### Names" belongs under "### Fixed"/);
	refused("### Fixed\n\n- A.\n", /under "### Fixed" an entry needs a smaller heading/);
	refused("### New\n", /nothing stands under "### New"/);
	refused("### New\n\n- A.\n\n### Fixed\n", /nothing stands under "### Fixed"/);
	refused("### New\n\n### Changed\n\n- A.\n", /a\.md:1: nothing stands under "### New"/);
	refused("### Fixed\n\n#### Names\n", /nothing stands under "#### Names"/);
	refused("### New\n\nA sentence.\n", /an entry begins with/);
	refused("### New\n\n- A.\nGoes on.\n", /a\.md:4: a line that belongs to an entry begins with two spaces/);
	refused("### New\n\n- A. <!-- how much? -->\n", /a comment would stop the release/);
	refused("### New\n\n- A:\n\n  ```ts\n  f();\n", /never closed/);
	refused("### New\n\n- A.\n", /a name is of small letters/, "My change.md");
	refused("### New\n\n- A.\n", /a name is of small letters/, "a.txt");
	// By hand: once there is no heading any more, nothing can be written there.
	refused(undefined, /write nothing under "Unreleased"/, "", `${EMPTY}- By hand.\n\n${OLD}`);
	refused(undefined, /no heading of the changelog/, "", `${EMPTY}### Repaired\n\n- By hand.\n\n${OLD}`);

	assert.equal(run(["--check"], EMPTY + OLD).code, 0);
	assert.equal(run(["--none"], EMPTY + OLD).code, 0);
	const left = run(["--none"], EMPTY + OLD, { "a.md": "### New\n\n- A.\n" });
	assert.equal(left.code, 1);
	assert.match(left.said, /release\/changes\/a\.md/);
	assert.match(run(["0.1.0-alpha.2"], EMPTY + OLD).said, /nothing new/);
	assert.match(run(["0.1.0-alpha.1"], EMPTY + OLD, { "a.md": "### New\n\n- A.\n" }).said, /has a version 0\.1\.0-alpha\.1 already/);
	assert.equal(run(["soon"], EMPTY + OLD, { "a.md": "### New\n\n- A.\n" }).code, 1);

	// Written by hand comes first, then the files by name. The headings have the order of the list, empty ones are gone.
	const files = {
		"b.md": "### Known faults\r\n\r\n- Known B.\r\n\r\n### Faster\r\n\r\n- Faster B.\r\n\r\n### New\r\n\r\n- New B,\r\n  two lines.\r\n",
		"a-2.md": "### Fixed\n\n#### Names\n\n- Name.\n\n#### Lists, maps, sets and strings\n\n- List of a file:\n\n  ```md\n  # no heading\n  ```\n\n  And after.\n- Second.\n",
		"a.md": "### New\n\n- New A.",
	};
	const hand = "# Changelog\n\n## Unreleased\n\n<!-- Put a line here. -->\n\n### New\n\n- By hand.\n\n### Changed\n\n### Fixed\n\n#### Loops and `switch`\n\n#### Lists, maps, sets and texts\n\n- List by hand.\n\n### Faster\n\n";
	assert.match(run(["--check"], hand + OLD, files).said, /3 files in release\/changes\/, 9 entries/);
	const { code, said } = run(["0.1.0-alpha.2"], hand + OLD, files);
	assert.equal(code, 0, said);
	const made = fs.readFileSync(log, "utf8");
	assert.equal(made.slice(made.indexOf("## 0.1.0-alpha.2")), `## 0.1.0-alpha.2

### New

- By hand.
- New A.
- New B,
  two lines.

### Fixed

#### Lists, maps, sets and strings

- List by hand.
- List of a file:

  \`\`\`md
  # no heading
  \`\`\`

  And after.
- Second.

#### Names

- Name.

### Faster

- Faster B.

### Known faults

- Known B.

${OLD}`);
	assert.deepEqual(fs.readdirSync(folder), ["README.md"]);
	// What it leaves behind is right, and takes the next file.
	assert.equal(run(["--check"], made, { "a.md": "### New\n\n- A.\n" }).code, 0);
	console.log("changes.mjs refuses and writes what it should");
} finally {
	fs.rmSync(temp, { recursive: true, force: true });
}
