// node packages/docs/copy.mjs            builds the site and writes `packages/docs/src/pages.blood` from its pages
// node packages/docs/copy.mjs --built    the same with the site as it was last built, in `apps/site/dist`
// node packages/docs/copy.mjs --skill    writes only `packages/docs/src/skill.blood`, the copy of `skills/bloodmoon/SKILL.md`, which the others write too
// node packages/docs/copy.mjs --check    fails when a page was changed after the copy was made. It needs no package and does not build the site
// node packages/docs/copy.mjs --check --built    also fails when what the pages take from the rest of the repository has changed
//
// `bloodmoon docs` shows this copy. The site makes Markdown of each of its pages (`apps/site/src/lib/markdown-pages.mjs`), and
// this puts it into the program. Which pages there are, their groups and their names come from the site's sidebar.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import * as listed from "../../apps/site/src/lib/sidebar.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const site = path.join(root, "apps/site");
const copy = path.join(import.meta.dirname, "src/pages.blood");
const read = file => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

function stop(why, status = 1) {
	console.error(why);
	process.exit(status);
}

const words = process.argv.slice(2);
if (words.some(w => !["--check", "--built", "--skill"].includes(w))) stop("usage: node packages/docs/copy.mjs [--check] [--built] [--skill]", 2);
const [isCheck, isBuilt, isSkill] = ["--check", "--built", "--skill"].map(w => words.includes(w));

const skill = path.join(import.meta.dirname, "src/skill.blood");
const skillMade = `namespace manual

// Written by packages/docs/copy.mjs from skills/bloodmoon/SKILL.md. Change that, not this file.
pub const SKILL: str = ${lines(read(path.join(root, "skills/bloodmoon/SKILL.md")))}
`;
if (isCheck && read(skill) !== skillMade) stop("bloodmoon docs has an old copy of the skill.\nRun `node packages/docs/copy.mjs --skill`, and commit packages/docs/src/skill.blood.");
if (!isCheck) fs.writeFileSync(skill, skillMade);
if (isSkill) process.exit();

/** The first of these that is a file. */
const existing = files => files.find(f => fs.statSync(f, { throwIfNoEntry: false })?.isFile());

/** Every page of the sidebar. A group within a group has the names of both. */
function pagesOf(items, groups = []) {
	return items.flatMap(item => {
		if (item.items) return pagesOf(item.items, [...groups, item.label]);
		const slug = typeof item === "string" ? item : item.slug;
		// A link to somewhere else is no page.
		if (!slug) return [];
		const source = existing([".mdx", ".md", "/index.mdx", "/index.md"].map(end => path.join(site, "src/content/docs", slug + end)));
		if (!source) stop(`the sidebar names ${slug}, and there is no such page`);
		return [{ slug, name: slug.replace(/^docs\//, ""), group: groups.join(": "), label: item.label, brief: item.about, source }];
	});
}
// `pages` is the sidebar with a few words about each page.
const pages = pagesOf(listed.pages ?? listed.sidebar);

/** Puts `file` and all that it imports from the site into `seen`. */
function reached(file, seen) {
	if (seen.has(file)) return seen;
	// How a part of a page looks does not show in its text.
	const text = read(file).replace(/<style[\s\S]*?<\/style>/g, "");
	seen.set(file, text);
	for (const [, names, to] of text.matchAll(/(?:\{([^{}]*)\}\s*)?\b(?:from|import)\s+["'](\.[^"']+)["']/g)) {
		const found = imported(file, to);
		if (!found) continue;
		const parts = names && partsOf(found);
		if (!parts) reached(found, seen);
		else for (const name of names.split(",").map(n => n.trim().split(/\s+as\s+/)[0]).filter(Boolean)) reached(parts.get(name) ?? stop(`${file} imports ${name}, and ${found} has none`), seen);
	}
	return seen;
}

/** The file that `file` names with `to`. */
function imported(file, to) {
	const at = path.resolve(path.dirname(file), to);
	return existing([at, `${at}.ts`, `${at}.mjs`, `${at}/index.ts`]);
}

/**
 * The files that `file` passes on, by the names it gives them, when it does nothing else. A page that imports one of them
 * does not depend on the others: with all of them, a change of any part would change the mark of every page.
 */
function partsOf(file) {
	const parts = new Map();
	for (const line of read(file).split("\n").filter(l => l.trim())) {
		const [, name, to] = /^export \{ default as (\w+) \} from "(\.[^"]+)";$/.exec(line) ?? [];
		if (!name) return undefined;
		parts.set(name, imported(file, to));
	}
	return parts;
}

/** What tells whether a page was changed: its source, the parts of the site it is made with, and the way it gets here. */
function digest(page) {
	const seen = reached(page.source, new Map());
	reached(path.join(site, "src/lib/markdown-pages.mjs"), seen);
	const hash = createHash("sha256");
	// Of the sidebar only what it says of this page, or a new page would change the marks of all others.
	hash.update(`${JSON.stringify([page.group, page.name, page.label, page.brief])}\0`);
	// By their names with `/`, or Windows would sort them in another way than Linux.
	const named = [...seen].map(([f, text]) => [path.relative(root, f).split(path.sep).join("/"), text]).sort(([a], [b]) => (a < b ? -1 : 1));
	for (const [name, text] of named) hash.update(`${name}\0${text}\0`);
	return hash.digest("hex").slice(0, 16);
}
const mark = page => `// ${path.relative(root, page.source).split(path.sep).join("/")} ${digest(page)}`;

const again = "Run `node packages/docs/copy.mjs`, which builds the site, and commit packages/docs/src/pages.blood.";
if (isCheck) {
	const has = new Set(fs.existsSync(copy) ? read(copy).split("\n").map(l => l.trim()).filter(l => l.startsWith("// apps/site/")) : []);
	const wants = pages.map(p => ({ mark: mark(p), name: p.name }));
	const old = wants.filter(w => !has.has(w.mark)).map(w => w.name);
	if (old.length > 0) stop(`bloodmoon docs has an old copy of: ${old.join(", ")}\n${again}`);
	if (has.size !== wants.length) stop(`bloodmoon docs has a page that the site no longer has.\n${again}`);
}

if (!isCheck || isBuilt) {
	if (!isBuilt) {
		const npm = (...args) => {
			if (spawnSync("npm", args, { cwd: site, stdio: "inherit", shell: process.platform === "win32" }).status !== 0) stop(`npm ${args.join(" ")} failed`);
		};
		if (!fs.existsSync(path.join(site, "node_modules"))) npm("ci");
		npm("run", "build");
	}
	const made = written();
	if (isCheck && made !== read(copy)) stop(`What bloodmoon docs shows is not what the site shows.\n${again}`);
	if (!isCheck) fs.writeFileSync(copy, made);
}
console.log(`${pages.length} pages, ${isCheck ? "as the site has them" : `${fs.statSync(copy).size} bytes`}`);

/** `s` as a string of Blood, on one line. */
function string(s) {
	return JSON.stringify(s).replaceAll("$", "$$$$");
}

/** `s` as a string of Blood that shows its lines. */
function lines(s) {
	let marks = "#";
	while (s.includes(`"${marks}`)) marks += "#";
	return `r${marks}"${s}"${marks}`;
}

function written() {
	let address;
	const list = pages.map(page => {
		const file = path.join(site, "dist", `${page.slug}.md`);
		if (!fs.existsSync(file)) stop(`there is no ${file}: build the site first`);
		const parts = /^# (.+)\n\n> (.+)\n\nThis page: (\S+) *\nAll pages: .+\n\n([\s\S]+)$/.exec(read(file));
		if (!parts) stop(`${file} does not begin as apps/site/src/lib/markdown-pages.mjs writes it`);
		const [, title, about, url, body] = parts;
		address ??= url.slice(0, -`${page.name}/`.length);
		if (url !== `${address}${page.name}/`) stop(`${file} says that it is at ${url}`);
		// The site links to the commit that it was built from, which would make every copy another one.
		const text = body.replace(/(\/bloodmoon\/(?:blob|tree)\/)[0-9a-f]{40}\//g, "$1main/").trim();
		return `    ${mark(page)}\n    Page { group: ${string(page.group)}, name: ${string(page.name)}, label: ${string(page.label ?? title)}, title: ${string(title)}, about: ${string(about)}, brief: ${string(page.brief ?? "")}, text: ${lines(`${text}\n`)} },\n`;
	});
	return `namespace manual

// Written by packages/docs/copy.mjs from the pages of the site, in the order of its sidebar. Change those, not this file.

/// Where the pages are on the web.
pub const ADDRESS: str = ${string(address)}

pub const PAGES: [Page; ${list.length}] = [
${list.join("")}]
`;
}
