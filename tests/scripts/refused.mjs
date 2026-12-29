// The cases of `tests/fixtures/refused`, each as a program of its own, for `cores-refused.mjs`, `dealt.mjs` and
// `broken.mjs`. The format is described in golden_tests.blood.
import fs from "node:fs";
import path from "node:path";

const here = path.join(import.meta.dirname, "../fixtures/refused");

/** `{ file, line, text, isLowered }` for each: its file, its number there from 1, and whether roblox-ts refuses it, not TypeScript. */
export const refusedCases = () => fs.readdirSync(here).filter(f => /\.tsx?$/.test(f)).flatMap(file => {
	const text = fs.readFileSync(path.join(here, file), "utf8");
	const said = fs.readFileSync(path.join(here, file.replace(/\.tsx?$/, ".txt")), "utf8").split("\n");
	const cut = text.indexOf("// ---\n");
	return text.slice(cut + 7).trimEnd().split("\n").map((line, i) => ({
		file,
		line: i + 1,
		// Made for who asks: the cases are many, and what they share is long.
		get text() {
			return `${text.slice(0, cut)}${line.replace(/ \/\/ (missed|differs|wording|unanswered): .*$/, "").replaceAll("⏎", "\n")}\n`;
		},
		isLowered: / roblox-ts /.test(said[i]),
	}));
});
