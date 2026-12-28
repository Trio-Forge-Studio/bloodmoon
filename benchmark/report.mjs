// Writes again the Markdown report of results saved by run.mjs, from their JSON:
//   node benchmark/report.mjs results/NAME.json...
//   node benchmark/report.mjs --only a,b results/NAME.json...   first leaves only these compilers in the JSON (lib/only.mjs)
import fs from "node:fs";
import { only } from "./lib/only.mjs";
import { writeReport } from "./lib/report.mjs";

const files = process.argv.slice(2);
const ids = files[0] === "--only" ? files.splice(0, 2)[1]?.split(",") : undefined;
if (files.length === 0) {
	console.error("usage: node benchmark/report.mjs [--only a,b] results/NAME.json...");
	process.exit(2);
}
for (const file of files) {
	let results = JSON.parse(fs.readFileSync(file, "utf8"));
	if (ids) {
		const unknown = ids.filter(id => !results.versions[id]);
		if (unknown.length > 0) {
			console.error(`${file} has no ${unknown.join(", ")}`);
			process.exit(2);
		}
		results = only(results, ids);
		fs.writeFileSync(file, JSON.stringify(results, null, "\t") + "\n");
	}
	const out = file.replace(/\.json$/, ".md");
	fs.writeFileSync(out, writeReport(results));
	console.log(`wrote ${out}`);
}
