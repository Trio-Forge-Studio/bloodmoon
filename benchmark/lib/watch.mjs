// Watch mode: how long from saving a file to its Luau being written, for the compilers that
// have a watch mode. Each compiler watches its own copy of the project; the edits are those of
// the build scenarios.
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { applyEdit } from "./graph.mjs";

export function outputOf(file) {
	let out = file.replace(/\.tsx?$/, ".luau");
	out = out.replace(/(^|\/)index\.luau$/, "$1init.luau");
	return path.join("out", out);
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function until(test, timeout) {
	const start = process.hrtime.bigint();
	while (!test()) {
		if (Number(process.hrtime.bigint() - start) / 1e9 > timeout) return undefined;
		await sleep(2);
	}
	return Number(process.hrtime.bigint() - start) / 1e9;
}

// Whether `file` holds `text`. It is read only when its size or time changed: a read raises an
// inotify event in a watched folder, and rbxts-rs restarts its debounce on every event, reads
// included, so reading the output every few milliseconds would hold its rebuild back.
const lastStat = new Map();
const has = (file, text) => {
	try {
		const { mtimeMs, size } = fs.statSync(file);
		const stamp = `${mtimeMs}:${size}`;
		const last = lastStat.get(`${file}|${text}`);
		if (last && last.stamp === stamp) return last.found;
		const found = fs.readFileSync(file, "utf8").includes(text);
		lastStat.set(`${file}|${text}`, { stamp, found });
		return found;
	} catch {
		return false;
	}
};

export async function watchRuns({ compilers, projects, variant, edits, runs, originals }) {
	const results = [];
	for (const c of compilers) {
		const dir = projects[`${variant}/${c.id}`];
		for (const f of [edits.leaf, edits.hub]) applyEdit(dir, f, 0, originals[c.id][f]);
		for (const p of ["out", "include"]) fs.rmSync(path.join(dir, p), { recursive: true, force: true });
		const { file, args } = c.watch(dir);
		const child = spawn(file, args, { cwd: dir, stdio: ["ignore", "pipe", "pipe"] });
		let output = "";
		child.stdout.on("data", d => (output += d));
		child.stderr.on("data", d => (output += d));
		const leafOut = path.join(dir, outputOf(edits.leaf));
		const hubOut = path.join(dir, outputOf(edits.hub));
		const first = await until(() => fs.existsSync(leafOut) && fs.existsSync(hubOut), 600);
		if (first === undefined) {
			results.push({ compiler: c.id, edit: "start", note: `no output after 600 s: ${output.slice(-300)}` });
			child.kill("SIGKILL");
			continue;
		}
		await sleep(2000);
		for (const [edit, target, out] of [
			["leaf", edits.leaf, leafOut],
			["hub", edits.hub, hubOut],
		]) {
			const times = [];
			for (let r = 0; r < runs; r++) {
				const n = 100 + r;
				applyEdit(dir, target, n, originals[c.id][target]);
				const t = await until(() => has(out, `benchmarkEdit = ${n}`), 120);
				if (t !== undefined) times.push(t);
				await sleep(1500);
			}
			applyEdit(dir, target, 0, originals[c.id][target]);
			await sleep(1500);
			const sorted = [...times].sort((a, b) => a - b);
			results.push({
				compiler: c.id,
				edit,
				wall: times.length
					? { median: sorted[Math.floor((sorted.length - 1) / 2)], min: sorted[0], max: sorted.at(-1), runs: times.length }
					: undefined,
				note: times.length < runs ? `${runs - times.length} of ${runs} edits never reached the output` : undefined,
			});
		}
		child.kill("SIGINT");
		await sleep(500);
		child.kill("SIGKILL");
	}
	return results;
}
