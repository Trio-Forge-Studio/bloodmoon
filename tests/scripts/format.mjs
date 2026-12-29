// node tests/scripts/format.mjs [-v] [--all] [--with=OPTION=VALUE,...] [PATH...]
// node tests/scripts/format.mjs --refresh
// Formats files with Bloodmoon and with the Prettier that tests/reference/prettier/ pins, and counts those that
// come out the same, byte for byte. Without a PATH: the fixtures here and the benchmark game.
//   -v     every file that differs, with its first differences, in place of a few
//   --all  also those that are the same
//   --with options of Prettier for all files, such as `--with=semi=false,tabWidth=4`
// --refresh writes what Prettier makes of each file of tests/fixtures/format/ beside it, for `blood test`. There
// a first line `// with: OPTION=VALUE,...` gives options.
// What Prettier gives is kept in tests/reference/prettier/cache/. Exits with 1 when a file differs; one that
// Bloodmoon refuses only counts.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { bloodmoon, prettier, root, sources } from "../reference/prettier/lib.mjs";

const args = process.argv.slice(2);
const verbose = args.includes("-v");
const named = args.filter(a => !a.startsWith("-"));
const chosen = args.find(a => a.startsWith("--with="))?.slice("--with=".length);
/** The same for Prettier. */
const read = given => Object.fromEntries((given?.split(",") ?? []).map(one => one.split("=")).map(([name, value]) => [name, /^(true|false|\d+)$/.test(value) ? JSON.parse(value) : value]));
const options = read(chosen);
/** For a `.json` its name decides, as it does for Bloodmoon. */
const asked = file => ({ filepath: file, ...(file.endsWith(".json") ? {} : { parser: "typescript" }) });
if (args.includes("--refresh")) {
	const folder = path.join(root, "tests/fixtures/format");
	for (const name of fs.readdirSync(folder).filter(name => /\.(tsx?|json)$/.test(name))) {
		const file = path.join(folder, name);
		const text = fs.readFileSync(file, "utf8");
		fs.writeFileSync(`${file}.txt`, await prettier.format(text, { ...read(/^\/\/ with: (.*)/.exec(text)?.[1]), ...asked(file) }));
	}
	process.exit();
}
const files = sources(named.length > 0 ? named : ["tests/fixtures", "benchmark"].map(d => path.join(root, d)).filter(d => fs.existsSync(d)));

const cache = path.join(root, "tests/reference/prettier/cache");
fs.mkdirSync(cache, { recursive: true });

/** What Prettier makes of a file, or `!! ` and why it does not. */
async function stock(file) {
	const text = fs.readFileSync(file, "utf8");
	const key = crypto.createHash("sha256").update(`${prettier.version}\0${/^(package|package-lock|composer)\.json$/.test(path.basename(file)) ? "package.json" : path.basename(file).replace(/^.*?((\.d)?\.[^.]*)$/, "$1")}\0${chosen ? `${chosen}\0` : ""}${text}`).digest("hex").slice(0, 32);
	const at = path.join(cache, key);
	if (fs.existsSync(at)) return fs.readFileSync(at, "utf8");
	let out;
	try {
		out = await prettier.format(text, { ...options, ...asked(file) });
	} catch (error) {
		out = `!! ${error.message.split("\n")[0]}`;
	}
	fs.writeFileSync(at, out);
	return out;
}

/** The first `count` places where two texts differ, each with the line before it. */
function differences(theirs, ours, count) {
	const a = theirs.split("\n");
	const b = ours.split("\n");
	const out = [];
	let i = 0;
	let j = 0;
	while (out.length < count && (i < a.length || j < b.length)) {
		if (a[i] === b[j]) {
			i++;
			j++;
			continue;
		}
		// The nearest line both go on with.
		let best;
		for (let d = 1; d < 60 && !best; d++) {
			for (let x = 0; x <= d; x++) {
				const [p, q] = [i + x, j + d - x];
				if (p < a.length && q < b.length && a[p] === b[q] && (a[p].trim().length > 2 || a[p + 1] === b[q + 1])) best ??= [p, q];
			}
		}
		const [p, q] = best ?? [a.length, b.length];
		const clip = list => (list.length > 8 ? [...list.slice(0, 8), "…"] : list);
		out.push([`   ${i + 1}: ${a[i - 1] ?? ""}`, ...clip(a.slice(i, p)).map(l => `    - ${l}`), ...clip(b.slice(j, q)).map(l => `    + ${l}`)].join("\n"));
		[i, j] = [p, q];
	}
	return out.join("\n");
}

const ours = bloodmoon(chosen ? ["--print-with", chosen] : ["--print"], files);
const counts = new Map();
const refusals = new Map();
const add = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
let shown = 0;
for (const file of files) {
	const theirs = await stock(file);
	const mine = ours.get(file);
	const name = path.relative(root, file);
	if (theirs.startsWith("!! ")) {
		add(counts, mine.startsWith("!! ") ? "refused by both" : "refused by Prettier only");
		if (verbose && !mine.startsWith("!! ")) console.log(`refused by Prettier only: ${name}\n    ${theirs}`);
	} else if (mine.startsWith("!! ")) {
		add(counts, "refused by Bloodmoon only");
		add(refusals, mine.trim().replace(/^!! \d+ /, ""));
		if (verbose) console.log(`refused: ${name}\n    ${mine.trim()}`);
	} else if (mine === theirs) {
		add(counts, "the same");
		if (args.includes("--all")) console.log(`the same: ${name}`);
	} else {
		add(counts, "different");
		if (verbose || shown++ < 10) console.log(`different: ${name}\n${differences(theirs, mine, verbose ? 3 : 2)}`);
	}
}
for (const [why, count] of [...refusals].sort((a, b) => b[1] - a[1]).slice(0, 15)) console.log(`refused ${count}: ${why}`);
console.log(`${files.length} files: ${[...counts].map(([what, count]) => `${count} ${what}`).join(", ")}`);
process.exitCode = counts.has("different") ? 1 : 0;
