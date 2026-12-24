// The Markdown table of a run's results.
const s = x => (x === undefined || Number.isNaN(x) ? "—" : x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2));
const mib = x => (x === undefined ? "—" : `${(x / 1048576).toFixed(0)}`);
const percent = x => `${(x * 100).toFixed(1)}%`;
const range = (m, f = s) => `${f(m.median)} (${f(m.min)}–${f(m.max)})`;

const WATCH_EDITS = { leaf: "leaf", hub: "hub, body", hubType: "hub, type" };
const SCENARIOS = { full: "Full build", noop: "No change", leaf: "Leaf edited", hub: "Hub, body", hubType: "Hub, type" };

function verdict(entry, scenario) {
	const r = entry.scenarios[scenario];
	if (!r) return "not run";
	if (!r.complete) {
		const last = r.runs.at(-1);
		return `**incomplete**: exit ${last.code}, problems in ${last.problemFiles.length} files, ${last.luauFiles} Luau files written`;
	}
	if (!entry.reference) return "reference";
	if (!r.check) return "not compared";
	const k = r.check;
	const documented = Object.entries(k.documented ?? {}).map(([kind, n]) => `${n} ${kind}`).join(", ");
	const different = documented ? `${k.different} different (${documented}${k.unexplained ? `, ${k.unexplained} otherwise` : ""})` : `${k.different} different`;
	const counts = `${k.identical} identical, ${different}, ${k.missing} missing${k.extra ? `, ${k.extra} extra` : ""}`;
	return r.right ? counts : `**wrong**: ${counts}`;
}

// One row per compiler and variant: the medians, with CPU beside wall time, since a compiler
// that waits (on the disk, on other processes) shows it as wall time above its CPU time.
function summary(results) {
	const lines = [];
	const order = ["full", "noop", "leaf", "hub", "hubType"].filter(k => results.settings.scenarios?.includes(k) ?? true);
	const head = order.flatMap(k => [`${SCENARIOS[k]} wall`, "CPU"]);
	lines.push("## Summary", "", "Medians, in seconds; peak memory of the full build in MiB; watch mode from saving the file to its Luau being written, and the CPU it takes while nothing changes, in percent of one core.", "");
	lines.push(`| Size | Variant | Compiler | ${head.join(" | ")} | Peak MiB | Watch leaf | Watch hub, body | Watch hub, type | Watch idle CPU | Output |`, `|${"---|".repeat(head.length + 9)}`);
	for (const [size, sr] of Object.entries(results.sizes)) {
		for (const [variant, vr] of Object.entries(sr.variants)) {
			for (const [id, entry] of Object.entries(vr)) {
				if (id === "watch") continue;
				const cells = order.flatMap(k => {
					const r = entry.scenarios[k];
					if (!r || entry.untimed) return ["—", "—"];
					return r.complete && r.right ? [s(r.wall.median), s(r.cpu.median)] : ["not a time", "—"];
				});
				const full = entry.scenarios.full;
				const watch = edit => {
					const w = vr.watch?.find(x => x.compiler === id && x.edit === edit);
					return w?.wall ? s(w.wall.median) : "—";
				};
				const idle = vr.watch?.find(x => x.compiler === id && x.edit === "idle");
				const verdicts = [...new Set(Object.keys(entry.scenarios).map(k => verdict(entry, k)))];
				lines.push(`| ${size} | ${variant} | ${results.versions[id].label} | ${cells.join(" | ")} | ${full?.complete && full.right && !entry.untimed ? mib(full.rss.median) : "—"} | ${watch("leaf")} | ${watch("hub")} | ${watch("hubType")} | ${idle ? percent(idle.share) : "—"} | ${verdicts.join("; ")} |`);
			}
		}
	}
	lines.push("");
	return lines;
}

export function writeReport(results) {
	const lines = [];
	const m = results.machine;
	lines.push(`# Benchmark results, ${results.started.slice(0, 10)}`, "");
	lines.push(
		`Machine: ${m.host}, ${m.distro ?? m.os}, ${m.cpu}, ${m.logicalCpus} logical CPUs${m.cgroupCpuLimit ? `, limited to ${m.cgroupCpuLimit} CPUs` : ""}, ${(m.memory / 2 ** 30).toFixed(0)} GiB. ${m.note}`,
		"",
		`Load average at the start: ${m.load.one.toFixed(2)} / ${m.load.five.toFixed(2)} / ${m.load.fifteen.toFixed(2)}${m.loadAfter ? `; at the end: ${m.loadAfter.one.toFixed(2)} / ${m.loadAfter.five.toFixed(2)} / ${m.loadAfter.fifteen.toFixed(2)}` : ""}. Each timed build also records the one-minute load when it started (in the JSON).`,
		"",
		`Runs: ${results.settings.runs} of each scenario, interleaved across compilers. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.${results.settings.slot ? " The warm-ups, each scenario (its rounds, interleaved) and each watcher took a turn of the machine alone, through `bm-slot.sh measure`, which waits for the other threads' builds and keeps new ones out; what they run outside it can still be there." : ""}`,
		"",
	);
	lines.push(...summary(results));
	lines.push("## Versions", "", "| Compiler | Versions |", "|---|---|");
	for (const [id, v] of Object.entries(results.versions)) {
		const { label, ...rest } = v;
		lines.push(`| ${label} | ${Object.entries(rest).map(([k, x]) => `${k} ${x}`).join(", ")} |`);
	}
	lines.push("");
	for (const [size, sr] of Object.entries(results.sizes)) {
		lines.push(`## Size: ${size}`, "");
		lines.push(`Source files: ${Object.entries(sr.files).map(([v, n]) => `${v} ${n}`).join(", ")}. Leaf edited: \`${sr.edits.leaf}\`. Hub edited (its body, and in "Hub, type" its types too): \`${sr.edits.hub}\`, imported directly by ${sr.edits.hubImporters} files and in all by ${sr.edits.hubDependents}.`, "");
		for (const [variant, vr] of Object.entries(sr.variants)) {
			lines.push(`### ${variant}`, "");
			lines.push("| Compiler | Scenario | Wall s | CPU s | Peak MiB | Output against its reference |", "|---|---|---|---|---|---|");
			for (const [id, entry] of Object.entries(vr)) {
				if (id === "watch") continue;
				for (const scenario of Object.keys(entry.scenarios)) {
					const r = entry.scenarios[scenario];
					// A time counts only when the build finished and its output is right.
					const counted = r.complete && r.right && !entry.untimed;
					lines.push(
						`| ${results.versions[id].label} | ${SCENARIOS[scenario] ?? scenario} | ${counted ? range(r.wall) : entry.untimed ? "not timed" : "not a time"} | ${counted ? range(r.cpu) : "—"} | ${counted ? range(r.rss, mib) : "—"} | ${verdict(entry, scenario)} |`,
					);
				}
			}
			lines.push("");
			if (vr.watch) {
				lines.push("Watch mode, from saving the file to its Luau being written:", "", "| Compiler | Edit | Seconds | Output |", "|---|---|---|---|");
				for (const w of vr.watch) {
					if (w.edit === "idle") lines.push(`| ${results.versions[w.compiler].label} | none, for ${w.window.toFixed(0)} s | — | ${s(w.cpu)} s of CPU: ${percent(w.share)} of one core |`);
					else lines.push(`| ${results.versions[w.compiler].label} | ${WATCH_EDITS[w.edit] ?? w.edit} | ${w.wall ? range(w.wall) : "—"} | ${w.note ?? ""} |`);
				}
				lines.push("");
			}
			for (const [id, entry] of Object.entries(vr)) {
				if (id === "watch") continue;
				const failed = Object.values(entry.scenarios).find(r => !r.complete);
				if (failed) {
					const last = failed.runs.at(-1);
					lines.push(`${results.versions[id].label} did not complete. Files with problems: ${last.problemFiles.length}. First problems:`, "", "```", ...last.problems.slice(0, 10), "```", "");
				}
				const differing = Object.values(entry.scenarios).find(r => r.check && r.check.different > 0);
				if (differing) {
					const k = differing.check;
					const list = files => `${files.slice(0, 15).map(f => `\`${f}\``).join(", ")}${files.length > 15 ? ", …" : ""}`;
					const label = results.versions[id].label;
					const ref = results.versions[entry.reference].label;
					if (k.unexplained > 0) lines.push(`${label}: files that differ from ${ref} in ways it does not document: ${list(k.unexplainedFiles)}`, "");
					const documented = k.differentFiles.filter(f => !k.unexplainedFiles.includes(f));
					if (documented.length > 0) lines.push(`${label}: files that differ from ${ref} only in ways it documents (lib/divergences.mjs): ${list(documented)}`, "");
				}
				if (entry.lune) lines.push(`${results.versions[id].label} in Lune: server ${entry.lune.server.ok ? "started" : `failed (${entry.lune.server.error})`}, client ${entry.lune.client.ok ? "started" : `failed (${entry.lune.client.error})`}.`, "");
			}
		}
	}
	return lines.join("\n") + "\n";
}
