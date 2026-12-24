// Writes again the Markdown report of results saved by run.mjs, from their JSON:
//   node benchmark/report.mjs results/NAME.json...
import fs from "node:fs";
import { writeReport } from "./lib/report.mjs";

const files = process.argv.slice(2);
if (files.length === 0) {
	console.error("usage: node benchmark/report.mjs results/NAME.json...");
	process.exit(2);
}
for (const file of files) {
	const out = file.replace(/\.json$/, ".md");
	fs.writeFileSync(out, writeReport(JSON.parse(fs.readFileSync(file, "utf8"))));
	console.log(`wrote ${out}`);
}
