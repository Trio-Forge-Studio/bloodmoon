// Reads constants out of the compiler's Blood source while the site is built, so that the
// documentation lists exactly what the compiler does. When a constant moves or changes form,
// the build fails and says which.

import { readRepo } from "./golden";

function unescape(s: string): string {
	return s.replace(/\\(n|t|"|\\)/g, (_, c) => ({ n: "\n", t: "\t", '"': '"', "\\": "\\" })[c as "n"]);
}

/** A `const NAME: str = "…"` of a Blood file. */
export function bloodString(file: string, name: string): string {
	const m = new RegExp(`const ${name}: str = "((?:[^"\\\\]|\\\\.)*)"`).exec(readRepo(file));
	if (!m) throw new Error(`${file} has no string constant ${name}`);
	return unescape(m[1]);
}

/** A `const NAME: [str; N] = [ … ]` of a Blood file. */
export function bloodList(file: string, name: string): string[] {
	const m = new RegExp(`const ${name}: \\[str; (\\d+)\\] = \\[([^\\]]*)\\]`).exec(readRepo(file));
	if (!m) throw new Error(`${file} has no list constant ${name}`);
	const items = [...m[2].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) => unescape(x[1]));
	if (items.length !== +m[1]) throw new Error(`${file}: ${name} should have ${m[1]} items, read ${items.length}`);
	return items;
}

/** The names of the `for name in [ … ]` list that follows `marker` in a Blood file. */
export function bloodLoopList(file: string, marker: string): string[] {
	const text = readRepo(file);
	const at = text.indexOf(marker);
	if (at < 0) throw new Error(`${file} does not contain ${marker}`);
	const m = /for \w+ in \[([^\]]*)\]/.exec(text.slice(at));
	if (!m) throw new Error(`${file}: no list after ${marker}`);
	return [...m[1].matchAll(/"([^"]*)"/g)].map((x) => x[1]);
}

/** The messages for programs that TypeScript takes and that cannot become Luau: `packages/syntax/src/messages.blood`. */
export function rbxtsMessages(): { name: string; text: string }[] {
	const text = readRepo("packages/syntax/src/messages.blood");
	const out = [...text.matchAll(/pub const (\w+): str = "((?:[^"\\]|\\.)*)"/g)].map((m) => ({
		name: m[1],
		text: unescape(m[2]),
	}));
	if (out.length < 30) throw new Error(`packages/syntax/src/messages.blood: read only ${out.length} messages`);
	return out;
}

/** The version of Bloodmoon, as `package.blood` has it. */
export const version = (() => {
	const m = /^ {4}version: "([^"]+)"$/m.exec(readRepo("apps/bloodmoon/package.blood"));
	if (!m) throw new Error("apps/bloodmoon/package.blood has no version");
	return m[1];
})();
