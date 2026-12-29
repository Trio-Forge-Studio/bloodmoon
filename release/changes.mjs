// node release/changes.mjs --check     is each file of release/changes/ right, and does nobody write under "Unreleased" by hand?
// node release/changes.mjs --none      the same, and is none left? For a release: what a file tells of is in the program, but not in the notes
// node release/changes.mjs VERSION     puts them into CHANGELOG.md, under `## VERSION`, and deletes them
//
// A pull request says what is new in a file of its own, release/changes/NAME.md, so that two of them never change the
// same lines of CHANGELOG.md. release/changes/README.md says how to write one. `--in DIR` takes another folder than the
// repository, for `try_changes.mjs`.
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

/** The headings, in the order in which a version has them. Those with `####` belong to the one with `###` above. */
const HEADINGS = [
	"### Before you update",
	"### New",
	"### Changed",
	"### Fixed",
	"#### Loops and `switch`",
	"#### Functions and classes",
	"#### `try`, promises and generators",
	"#### Lists, maps, sets and strings",
	"#### The library `bloodmoon`",
	"#### Names",
	"#### Types and errors",
	"#### Builds, `--watch` and the command line",
	"#### `bloodmoon test`",
	"#### The linter and the editor",
	"### Faster",
	"### Known faults",
];
/** Under these an entry needs one of the smaller headings too. */
const PARTED = HEADINGS.filter((h, i) => h.startsWith("### ") && HEADINGS[i + 1]?.startsWith("#### "));
/** What was written under "Unreleased" by hand may have a heading by its name from before. */
const BEFORE = { "#### Lists, maps, sets and texts": "#### Lists, maps, sets and strings" };
const EMPTY = "## Unreleased\n\n<!-- Write nothing here: what is new goes into a file of its own, release/changes/NAME.md. -->\n\n";

const { values, positionals } = parseArgs({ allowPositionals: true, options: { check: { type: "boolean" }, none: { type: "boolean" }, in: { type: "string" } } });
const repo = values.in ?? path.join(import.meta.dirname, "..");
const folder = path.join(repo, "release/changes");
const read = file => fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n");

/** The entries of `text` by their heading, and what is wrong with it as `[line, why]`. */
function entries(text, renamed = {}) {
	const found = new Map(), wrong = [];
	let big, heading, at = 0, held = true, fence = false;
	const close = () => {
		if (heading && !held) wrong.push([at, `nothing stands under "${heading}"`]);
	};
	text.split("\n").forEach((line, i) => {
		const say = why => wrong.push([i + 1, why]);
		if (line.includes("<!--")) say("a comment would stop the release: write what is open into the pull request");
		if (/^\s*```/.test(line)) fence = !fence;
		else if (!fence && /^#/.test(line)) {
			// A heading right above a smaller one of its own holds that one.
			const name = renamed[line.trim()] ?? line.trim(), known = HEADINGS.indexOf(name);
			const inside = name.startsWith("#### ") && heading === big && PARTED.includes(big);
			if (!inside) close();
			[heading, at, held] = [name, i + 1, false];
			if (known < 0) {
				say(`no heading of the changelog: "${name}". They are:\n${HEADINGS.map(h => `    ${h}`).join("\n")}`);
				held = true;
			} else if (name.startsWith("### ")) big = name;
			else if (big !== HEADINGS.slice(0, known).findLast(h => h.startsWith("### "))) say(`"${name}" belongs under "${HEADINGS.slice(0, known).findLast(h => h.startsWith("### "))}"`);
			return;
		}
		if (!line.trim()) {
			if (held && heading) found.get(heading)?.push("");
			return;
		}
		if (!heading) return void say("this stands above the first heading, such as `### New`");
		if (!held) {
			if (PARTED.includes(heading)) say(`under "${heading}" an entry needs a smaller heading too, such as "${HEADINGS[HEADINGS.indexOf(heading) + 1]}"`);
			if (!line.startsWith("- ")) say("an entry begins with `- `");
			if (!found.has(heading)) found.set(heading, []);
		} else if (!/^(- |  )/.test(line)) say("a line that belongs to an entry begins with two spaces, and a new entry with `- `");
		held = true;
		found.get(heading)?.push(line.trimEnd());
	});
	close();
	if (fence) wrong.push([text.split("\n").length, "a ``` is never closed"]);
	for (const [name, lines] of found) found.set(name, lines.join("\n").trim());
	return { found, wrong };
}

/** The files, by their names and not by the language of the computer, so that everybody gets the same order. */
const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter(f => f !== "README.md").sort((a, b) => (a < b ? -1 : 1)) : [];
const log = path.join(repo, "CHANGELOG.md"), all = read(log);
const start = all.indexOf("## Unreleased\n"), end = all.indexOf("\n## ", start) + 1;
if (start < 0 || !end) stop(['CHANGELOG.md: "## Unreleased" has to stand above the versions']);

const wrong = [], parts = [];
/** What is written by hand from before there were files. Once a version has gone out, it is empty and stays so. */
const hand = all.slice(start, end).split("\n").slice(1).join("\n").replace(/<!--.*?-->/gs, "");
if (/^### /m.test(hand)) {
	const { found, wrong: bad } = entries(hand, BEFORE);
	parts.push(found);
	// An empty heading is right here: they are all there from the start.
	wrong.push(...bad.filter(([, why]) => !why.startsWith("nothing stands")).map(([line, why]) => `CHANGELOG.md, line ${line} under "Unreleased": ${why}`));
} else if (hand.trim()) wrong.push('CHANGELOG.md: write nothing under "Unreleased". What is new goes into a file of its own: see release/changes/README.md');
for (const file of files) {
	const name = `release/changes/${file}`;
	if (!/^[a-z0-9][a-z0-9-]*\.md$/.test(file)) {
		wrong.push(`${name}: a name is of small letters, digits and \`-\`, and ends in .md`);
		continue;
	}
	const { found, wrong: bad } = entries(read(path.join(folder, file)));
	if (!found.size && !bad.length) wrong.push(`${name}: it is empty`);
	wrong.push(...bad.map(([line, why]) => `${name}:${line}: ${why}`));
	parts.push(found);
}

/** Says what is wrong, and ends. */
function stop(lines) {
	for (const line of lines) console.error(line);
	process.exit(1);
}
if (wrong.length) stop(wrong);
const entriesIn = texts => texts.join("\n").split("\n").filter(line => line.startsWith("- ")).length;
const count = entriesIn([hand, ...files.map(file => read(path.join(folder, file)))]);

if (values.none && count) stop([`CHANGELOG.md does not have what these tell of yet, so node release/changes.mjs VERSION has to come first:`, ...files.map(f => `    release/changes/${f}`), ...(entriesIn([hand]) ? ['    what is under "Unreleased"'] : [])]);
if (values.check || values.none) console.log(`${files.length} files in release/changes/, ${count} entries for the next version`);
else {
	const [version] = positionals;
	if (!/^\d+\.\d+\.\d+(-[a-z]+\.\d+)?$/.test(version ?? "")) stop(["node release/changes.mjs --check, or a version such as 0.1.0-alpha.2"]);
	if (all.includes(`\n## ${version}\n`)) stop([`CHANGELOG.md has a version ${version} already`]);
	if (!count) stop(["there is nothing new to write down"]);
	const under = heading => parts.map(found => found.get(heading)).filter(Boolean).join("\n");
	const section = HEADINGS.flatMap((heading, i) => {
		const text = under(heading);
		const below = PARTED.includes(heading) && HEADINGS.slice(i + 1).some((h, j, rest) => h.startsWith("#### ") && !rest.slice(0, j).some(h => h.startsWith("### ")) && under(h));
		return text ? [heading, text] : below ? [heading] : [];
	});
	if (entriesIn(section) !== count) stop([`${count} entries went in, and ${entriesIn(section)} came out: this is a fault of changes.mjs, and nothing is written`]);
	fs.writeFileSync(log, `${all.slice(0, start)}${EMPTY}## ${version}\n\n${section.join("\n\n")}\n\n${all.slice(end)}`);
	for (const file of files) fs.rmSync(path.join(folder, file));
	console.log(`CHANGELOG.md has ${count} entries under ${version}, ${files.length} files of release/changes/ are gone`);
}
