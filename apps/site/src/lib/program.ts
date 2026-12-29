// The options and settings of Bloodmoon's commands, read out of the program's source while the site is built. A page
// that leaves one out, or tells of one that is gone, fails the build.
import { readRepo } from "./golden";
import { bloodString } from "./source";

export interface Option {
	/** How it is written: `-p, --project DIR`. */
	name: string;
	what: string;
}

/** The options that a `--help` text lists: two spaces, the option, two spaces or more, and what it does. */
export function options(file: string, name = "USAGE"): Option[] {
	const out: Option[] = [];
	for (const line of bloodString(file, name).split("\n")) {
		const one = /^ {2}(-{1,2}\w[^ ]*(?: \S+)*|[A-Z]+) {2,}(\S.*)$/.exec(line);
		if (one) out.push({ name: one[1], what: one[2] });
		else if (/^ {10,}\S/.test(line) && out.length > 0) out[out.length - 1].what += ` ${line.trim()}`;
	}
	if (out.length === 0) throw new Error(`${file}: ${name} lists no options`);
	return out;
}

/** The names in the first `match name { … }` after `after` in a Blood file. */
export function matched(file: string, after: string): string[] {
	const text = readRepo(file);
	const from = text.indexOf(after);
	const at = from + text.slice(from).search(/match (\w\.)?name \{/);
	const m = /^match (?:\w\.)?name \{\n(\s+)[\s\S]*?\n\1_ =>/.exec(text.slice(at));
	if (from < 0 || at < from || !m) throw new Error(`${file}: no names after ${after}`);
	return [...m[0].matchAll(new RegExp(`^${m[1]}((?:"\\w+"(?: \\| )?)+) =>`, "gm"))].flatMap((x) => [...x[1].matchAll(/"(\w+)"/g)].map((n) => n[1]));
}

export interface FormatOption {
	name: string;
	/** What it takes, as it is written in JSON. */
	values: string[];
	default: string;
}

/** The options of `bloodmoon fmt` that change something in TypeScript, with what they take and what they are without a word. */
export function formatOptions(): FormatOption[] {
	const settings = readRepo("packages/format/src/settings.blood");
	const struct = /pub struct Options \{([\s\S]*?)\n\}/.exec(readRepo("packages/format/src/options.blood"))![1];
	const kinds = /priv fn option_kind[\s\S]*?\n\}/.exec(settings)![0];
	const apply = settings.slice(settings.indexOf("priv fn Settings.apply("));
	const letters = (s: string) => s.replace(/[^a-z0-9]/gi, "").toLowerCase();
	const out: FormatOption[] = [];
	for (const name of matched("packages/format/src/settings.blood", "priv fn Settings.apply(")) {
		const arm = new RegExp(`\\n\\s+"${name}" => (\\{ out\\.[\\s\\S]*?\\n|\\{\\n[\\s\\S]*?\\n {8}\\})`).exec(apply)?.[1];
		const field = arm && /out\.(\w+) = /.exec(arm)?.[1];
		// Taken for Prettier's sake, and without a meaning here.
		if (!arm || !field) continue;
		const usual = new RegExp(`pub ${field}: [\\w]+ = \\.?(\\w+)`).exec(struct)?.[1];
		const kind = new RegExp(`"${name}"[^\\n]*=> \\.Some\\(\\.(\\w+)(?:\\("([^"]+)"\\))?\\)`).exec(kinds);
		if (!usual || !kind) throw new Error(`format/: cannot read the option ${name}`);
		if (kind[1] === "Whole") out.push({ name, values: ["number"], default: usual });
		else if (kind[1] === "YesNo") out.push({ name, values: ["true", "false"], default: usual });
		else {
			const words = kind[2].split(" ");
			const test = /= text (==|!=) "([\w-]+)"/.exec(arm);
			const word = test
				? (usual === "true") === (test[1] === "==") ? test[2] : words.find((w) => w !== test[2])
				: words.find((w) => letters(w) === letters(usual));
			if (!word) throw new Error(`format/: cannot read what ${name} is without a word`);
			out.push({ name, values: words.map((w) => `"${w}"`), default: `"${word}"` });
		}
	}
	if (out.length < 15) throw new Error(`format/: read only ${out.length} options`);
	return out;
}
