// NODE_OPTIONS=--require=.../oracle-7/stock.cjs node oracle-7/refused.mjs OUT.json [NAME...]
// What stock roblox-ts says of each case of golden/refused with the TypeScript of stock.cjs, by file: the lines of its .txt.
// golden/refresh.mjs keeps what it asked by the text of a case, and would not ask again. With NAMEs, only those, written to their .txt too.
import fs from "node:fs";
import path from "node:path";
import "../oracle/guesses.mjs";
import { diagnose } from "../oracle/diagnose.mjs";

const T = path.join(import.meta.dirname, "..");
const texts = {}, cases = {}, only = process.argv.slice(3);
for (const f of fs.readdirSync(`${T}/golden/refused`).filter(f => /\.tsx?$/.test(f))) {
	if (only.length > 0 && !only.includes(path.parse(f).name)) continue;
	const { name, ext } = path.parse(f), text = fs.readFileSync(`${T}/golden/refused/${f}`, "utf8"), cut = text.indexOf("// ---\n"), shared = text.slice(0, cut);
	cases[name] = text.slice(cut + 7).trimEnd().split("\n").map((line, i) => {
		const id = `${name}_${i}${ext}`;
		texts[id] = `${shared}${line.replace(/ \/\/ (missed|differs|wording): .*$/, "").replaceAll("⏎", "\n")}\n`;
		return { id, from: shared.length };
	});
}
const said = diagnose(texts), out = {};
for (const name in cases) out[name] = cases[name].map(({ id, from }) => said[id].map(({ start, length, code, text }) => code === "crash" ? `${code} ${text}` : `${start - from + 1}+${length} ${code} ${text.replaceAll("\n", "\\n")}`).join("\t") || "ok");
fs.writeFileSync(process.argv[2], JSON.stringify(out));
for (const name of only) fs.writeFileSync(`${T}/golden/refused/${name}.txt`, `${out[name].join("\n")}\n`);
