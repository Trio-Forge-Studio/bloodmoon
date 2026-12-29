// Reads the compiler's test fixtures while the site is built, so that every example on the
// site is the exact TypeScript of `tests/fixtures/` and the exact Luau that stock roblox-ts makes of
// it, which Bloodmoon's tests require byte for byte. When a fixture changes, the site changes
// with it; when an excerpt can no longer be found, the build fails instead of going stale.

import fs from "node:fs";
import path from "node:path";

/** The repository's root: the folder above `apps/`, or BLOODMOON_ROOT. */
export const repoRoot = path.resolve(process.env.BLOODMOON_ROOT ?? path.join(process.cwd(), "../.."));

if (!fs.existsSync(path.join(repoRoot, "tests/fixtures"))) {
	throw new Error(
		`No tests/fixtures/ folder in ${repoRoot}. Build the site from apps/site/, or set BLOODMOON_ROOT to the repository.`,
	);
}

/** Reads a file of the repository, by its path from the root. */
export function readRepo(relative: string): string {
	const file = path.join(repoRoot, relative);
	if (!fs.existsSync(file)) throw new Error(`The site reads ${relative}, which does not exist.`);
	return fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
}

/** The names of the files in a folder of the repository, or none if it does not exist. */
export function listRepo(relative: string): string[] {
	const at = path.join(repoRoot, relative);
	return fs.existsSync(at) ? fs.readdirSync(at).sort() : [];
}

export function existsRepo(relative: string): boolean {
	return fs.existsSync(path.join(repoRoot, relative));
}

/**
 * Which lines of a file to show. Without one, the whole file.
 * - `from`: the first line that contains this text, or matches this pattern.
 * - `to`: the first line at or after `from` that contains or matches it; the excerpt ends there.
 * - `count`: how many lines, instead of `to`.
 * - `drop`: leave out lines that contain this text (such as the header roblox-ts writes).
 */
export interface Lines {
	from?: string | RegExp;
	to?: string | RegExp;
	count?: number;
	drop?: string[];
}

function matches(line: string, test: string | RegExp): boolean {
	return typeof test === "string" ? line.includes(test) : test.test(line);
}

export function excerpt(text: string, lines: Lines | undefined, where: string): string {
	let all = text.replace(/\n$/, "").split("\n");
	if (!lines) return all.join("\n");
	let start = 0;
	if (lines.from !== undefined) {
		start = all.findIndex((l) => matches(l, lines.from!));
		if (start < 0) throw new Error(`${where}: no line matches from ${String(lines.from)}`);
	}
	let end = all.length - 1;
	if (lines.to !== undefined) {
		const found = all.findIndex((l, i) => i >= start && matches(l, lines.to!));
		if (found < 0) throw new Error(`${where}: no line after ${start + 1} matches to ${String(lines.to)}`);
		end = found;
	} else if (lines.count !== undefined) {
		end = start + lines.count - 1;
		if (end >= all.length) throw new Error(`${where}: fewer than ${lines.count} lines from line ${start + 1}`);
	}
	all = all.slice(start, end + 1);
	if (lines.drop) all = all.filter((l) => !lines.drop!.some((d) => l.includes(d)));
	// Take off the indentation the excerpt has in common.
	const indents = all.filter((l) => l.trim()).map((l) => /^\t*/.exec(l)![0].length);
	const common = indents.length ? Math.min(...indents) : 0;
	return all.map((l) => l.slice(common)).join("\n");
}

/** A fixture: its TypeScript (`.ts` or `.tsx`) and the Luau roblox-ts makes of it. */
export interface Fixture {
	name: string;
	source: string;
	sourcePath: string;
	sourceLang: "ts" | "tsx";
	luau: string;
	luauPath: string;
}

export function fixture(name: string): Fixture {
	const base = `tests/fixtures/${name}`;
	const tsx = existsRepo(`${base}.tsx`);
	const sourcePath = tsx ? `${base}.tsx` : `${base}.ts`;
	const luauPath = `${base}.luau`;
	return {
		name,
		source: readRepo(sourcePath),
		sourcePath,
		sourceLang: tsx ? "tsx" : "ts",
		luau: readRepo(luauPath),
		luauPath,
	};
}

/** The header line roblox-ts writes at the top of every file. */
export const header = /^-- Compiled with roblox-ts v\S+$/;

/** The version of roblox-ts the output matches, read from the fixtures' header. */
export function rbxtsVersion(): string {
	const first = readRepo("tests/fixtures/basics.luau").split("\n")[0];
	const m = /^-- Compiled with roblox-ts v(\S+)$/.exec(first);
	if (!m) throw new Error("tests/fixtures/basics.luau does not start with roblox-ts's header");
	return m[1];
}

/** What Bloodmoon says against a refused case: where, the code (`bloodmoon` or `TS2322`) and the text. */
export interface Diagnostic {
	/** The column where it starts in the case, from 1. */
	column: number;
	length: number;
	code: string;
	message: string;
}

/** `said`, in the words of roblox-ts, as Bloodmoon says it: by the table of `packages/syntax/src/stock_words.blood`. */
function asOurs(said: string): string {
	const messages = readRepo("packages/syntax/src/messages.blood");
	for (const [, name, stock] of readRepo("packages/syntax/src/stock_words.blood").matchAll(/^ {4}\((\w+), (".*")\),$/gm)) {
		if (JSON.parse(stock) !== said) continue;
		const own = new RegExp(`^pub const ${name}: str = (".*")$`, "m").exec(messages);
		if (!own) throw new Error(`packages/syntax/src/messages.blood has no ${name}`);
		return JSON.parse(own[1]);
	}
	return said;
}

/** One case of `tests/fixtures/refused`, which Bloodmoon refuses the same way as roblox-ts. */
export interface Refusal {
	file: string;
	/** The declarations above `// ---`, which come before the case. */
	prelude: string;
	program: string;
	diagnostics: Diagnostic[];
}

/**
 * The cases of `tests/fixtures/refused/NAME.ts` that Bloodmoon refuses with the same code, place and
 * text as roblox-ts: those without a `// missed:`, `// differs:` or `// wording:` comment. Each
 * is compiled on its own after the declarations above `// ---`; the same line of `NAME.txt`
 * says `COLUMN+LENGTH CODE MESSAGE` for each problem, separated by tabs, in the words of roblox-ts. Where Bloodmoon
 * has others, `packages/syntax/src/stock_words.blood` says so.
 */
export function refusals(name: string): Refusal[] {
	const ts = readRepo(`tests/fixtures/refused/${name}.ts`);
	const txt = readRepo(`tests/fixtures/refused/${name}.txt`).replace(/\n$/, "").split("\n");
	const at = ts.indexOf("// ---\n");
	if (at < 0) throw new Error(`tests/fixtures/refused/${name}.ts has no // --- line`);
	const cases = ts.slice(at + 7).replace(/\n$/, "").split("\n");
	const out: Refusal[] = [];
	cases.forEach((c, i) => {
		const said = txt[i];
		if (!said || said === "ok" || / \/\/ (missed|differs|wording): /.test(c)) return;
		const diagnostics: Diagnostic[] = [];
		for (const part of said.split("\t")) {
			const m = /^(\d+)\+(\d+) (\S+) (.*)$/.exec(part);
			if (!m) return;
			diagnostics.push({ column: +m[1], length: +m[2], code: m[3] === "roblox-ts" ? "bloodmoon" : m[3], message: asOurs(m[4].replace(/\\n/g, "\n")) });
		}
		out.push({ file: `${name}.ts`, prelude: ts.slice(0, at), program: c.replace(/⏎/g, "\n"), diagnostics });
	});
	return out;
}

/** The numbers of `tests/fixtures/conformance.txt`: how much of roblox-ts's own test suite passes. */
export interface Conformance {
	files: [number, number];
	cases: [number, number];
	snippets: [number, number];
	/** Cases and snippets left aside on purpose because they only compile under `@ts-nocheck`. */
	nocheck: number;
}

export function conformance(): Conformance | undefined {
	if (!existsRepo("tests/fixtures/conformance.txt")) return undefined;
	const text = readRepo("tests/fixtures/conformance.txt");
	const pick = (label: string): [number, number] => {
		const m = new RegExp(`^${label}\\s+(\\d+) of (\\d+)`, "m").exec(text);
		if (!m) throw new Error(`tests/fixtures/conformance.txt has no line for ${label}`);
		return [+m[1], +m[2]];
	};
	const nocheck = text.split("\n").filter((l) => /^on purpose\s/.test(l) && l.includes("@ts-nocheck")).length;
	return { files: pick("files"), cases: pick("cases"), snippets: pick("snippets"), nocheck };
}

/** The one case of `tests/fixtures/refused/NAME.ts` that contains `text` (with `⏎` read as a line break). */
export function refusal(name: string, text: string): Refusal {
	const found = refusals(name).filter((r) => r.program.includes(text.replace(/⏎/g, "\n")));
	if (found.length !== 1) {
		throw new Error(`tests/fixtures/refused/${name}.ts has ${found.length} refused cases with ${JSON.stringify(text)}, not 1`);
	}
	return found[0];
}

/** Where a problem of a refused case is: its line and column in the file the test compiles. */
function place(r: Refusal, d: Diagnostic) {
	const before = r.prelude.split("\n").length - 1;
	const offset = d.column - 1;
	const head = r.program.slice(0, offset).split("\n");
	const endHead = r.program.slice(0, offset + d.length).split("\n");
	return {
		line: before + head.length,
		column: head[head.length - 1].length + 1,
		lastLine: before + endHead.length,
		endColumn: endHead[endHead.length - 1].length + 1,
		firstCaseLine: head.length - 1,
		lastCaseLine: endHead.length - 1,
	};
}

/**
 * What Bloodmoon prints for a refused case compiled as its file, the way packages/compiler/src/report/report.blood
 * writes it in a terminal without color. `as` is the file name to print, so that a page shows a
 * path a game would have rather than the test's.
 */
export function pretty(r: Refusal, as: string = r.file): string {
	const lines = r.program.split("\n");
	let out = "";
	for (const d of r.diagnostics) {
		const p = place(r, d);
		if (p.lastLine - p.line >= 4) throw new Error("pretty() does not shorten problems of five lines or more");
		out += `${as}:${p.line}:${p.column} - error ${d.code}: ${d.message}\n\n`;
		const width = String(p.lastLine).length;
		for (let i = p.firstCaseLine; i <= p.lastCaseLine; i++) {
			const n = p.line + (i - p.firstCaseLine);
			const text = lines[i].trimEnd().replace(/\t/g, " ");
			const mark = i === p.firstCaseLine ? p.column - 1 : text.length - text.trimStart().length;
			const stop = i === p.lastCaseLine ? Math.min(p.endColumn - 1, text.length) : text.length;
			out += `${String(n).padStart(width)} ${text}\n`;
			out += `${" ".repeat(width)} ${" ".repeat(mark)}${"~".repeat(Math.max(stop - mark, 1))}\n`;
		}
		out += "\n";
	}
	const n = r.diagnostics.length;
	return out + `Found ${n} error${n === 1 ? "" : "s"}.`;
}

/** The same, one line for each problem, as Bloodmoon prints it when its output is not a terminal. */
export function plain(r: Refusal, as: string = r.file): string {
	return r.diagnostics
		.map((d) => {
			const p = place(r, d);
			const text = d.message.split("\n").map((l) => l.trim()).join(" ");
			return `${as}:${p.line}:${p.column}: error ${d.code}: ${text}`;
		})
		.join("\n");
}

/**
 * A mistake made in a file of a project fixture: its line that contains `from` has `to` there
 * instead, and `r` is the same mistake as a refused case, which gives the code and the text.
 * The case's place is moved to that line, so that `pretty` prints what the project's build prints.
 */
export function mistake(file: string, from: string, to: string, r: Refusal): Refusal {
	const lines = readRepo(file).split("\n");
	const at = lines.findIndex((l) => l.includes(from));
	if (at < 0) throw new Error(`${file}: no line contains ${from}`);
	// A reader copies the file from the page, where a tab is two spaces.
	const program = lines[at].replace(/\t/g, "  ").replace(from, to);
	const [d] = r.diagnostics;
	const wrong = r.program.slice(d.column - 1, d.column - 1 + d.length);
	const column = program.indexOf(wrong) + 1;
	if (r.diagnostics.length !== 1 || column === 0) throw new Error(`${file}: ${to} is not the mistake of ${r.file}`);
	return { ...r, prelude: `${lines.slice(0, at).join("\n")}\n`, program, diagnostics: [{ ...d, column }] };
}
