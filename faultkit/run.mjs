// run.mjs SHARD OF: plants every fault of faults.json whose id is SHARD of OF, one at a time, and keeps which tests say so.
import fs from "node:fs";
import { spawnSync } from "node:child_process";
const [shard, of] = process.argv.slice(2).map(Number);
const all = JSON.parse(fs.readFileSync("faultkit/faults.json", "utf8")).filter(f => f.id % of === shard);
const results = [];
const test = minutes => {
	const at = Date.now();
	const done = spawnSync("blood", ["test"], { encoding: "utf8", timeout: minutes * 60_000, maxBuffer: 1 << 30, killSignal: "SIGKILL" });
	const said = (done.stdout ?? "") + (done.stderr ?? "");
	const failed = [...new Set([...said.matchAll(/rerun: blood test '(.+?)' --engine/g)].map(m => m[1]))].sort();
	const sum = said.match(/listed=.*/)?.[0];
	return { status: done.status, seconds: Math.round((Date.now() - at) / 1000), sum, failed, tail: sum && (failed.length || done.status === 0) ? undefined : said.slice(-1500) };
};
const keep = r => { results.push(r); fs.writeFileSync("faults-result.json", JSON.stringify(results, null, 1)); console.log(r.id, r.status, r.seconds, r.sum, r.failed.length, r.file, r.line, r.tail ?? ""); };
keep({ id: "none", ...test(20) });
for (const f of all) {
	const text = fs.readFileSync(f.file, "utf8");
	const lines = text.split("\n");
	const same = lines.flatMap((l, i) => (l === f.old ? [i] : []));
	if (same.length === 0) { keep({ ...f, status: "gone", failed: [] }); continue; }
	const at = f.nth !== undefined ? same[f.nth] : same[0];
	lines[at] = f.new;
	fs.writeFileSync(f.file, lines.join("\n"));
	keep({ ...f, ...test(12) });
	fs.writeFileSync(f.file, text);
}
