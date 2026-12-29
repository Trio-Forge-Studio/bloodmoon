// The Markdown table of a run's results.
import { TENTH, drift } from "./steady.mjs";

const s = x => (x === undefined || Number.isNaN(x) ? "—" : x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2));
const mib = x => (x === undefined ? "—" : `${(x / 1048576).toFixed(0)}`);
const percent = x => `${(x * 100).toFixed(1)}%`;
const range = (m, f = s) => `${f(m.median)} (${f(m.min)}–${f(m.max)})`;

const WATCH_EDITS = { leaf: "leaf", hub: "hub, body", hubType: "hub, type" };
const SCENARIOS = { full: "Full build", noop: "No change", leaf: "Leaf edited", hub: "Hub, body", hubType: "Hub, type", afresh: "After an edit against from nothing" };

function verdict(entry, scenario) {
	const r = entry.scenarios[scenario];
	if (!r) return "not run";
	if (!r.complete) {
		const last = r.runs.at(-1);
		return `**incomplete**: exit ${last.code}, problems in ${last.problemFiles.length} files, ${last.luauFiles} Luau files written`;
	}
	if (!entry.reference) return "reference";
	if (!r.check) return "not compared";
	return r.right ? counts(r.check) : `**wrong**: ${counts(r.check)}`;
}

function counts(k) {
	const documented = Object.entries(k.documented ?? {}).map(([kind, n]) => `${n} ${kind}`).join(", ");
	const different = documented ? `${k.different} different (${documented}${k.unexplained ? `, ${k.unexplained} otherwise` : ""})` : `${k.different} different`;
	return `${k.identical} identical${k.own ? ` (${k.own} of them Bloodmoon's own)` : ""}, ${different}, ${k.missing} missing${k.extra ? `, ${k.extra} extra` : ""}`;
}

/** What each watcher holds, from `lib/watch.mjs`; nothing for results from before it was recorded. */
function watchMemory(watch, results) {
	const ids = [...new Set(watch.filter(w => w.memory).map(w => w.compiler))];
	if (ids.length === 0) return [];
	const kinds = Object.keys(WATCH_EDITS).filter(k => watch.some(w => w.edit === k && w.memory));
	const of = (id, edit) => watch.find(w => w.compiler === id && w.edit === edit)?.memory;
	const lines = [
		"Resident memory of each watcher, in MiB: what it holds once idle after its first build, and its peak from saving the file until everything is written, the highest of the edits of each kind. \"At most\": the sum of the peaks of several processes, which need not have come together.",
		"",
		`| Compiler | Idle | ${kinds.map(k => `Peak, ${WATCH_EDITS[k]}`).join(" | ")} |`,
		`|---|---|${"---|".repeat(kinds.length)}`,
	];
	for (const id of ids) {
		// Peaks of several processes need not have come together; one that came or went during an edit took its
		// peak with it.
		const bound = m => (m.partial && m.summed ? "about " : m.partial ? "at least " : m.summed ? "at most " : "");
		const peak = m => (m ? `${bound(m)}${mib(m.peak)}` : "—");
		lines.push(`| ${results.versions[id].label} | ${mib(of(id, "idle")?.resident)} | ${kinds.map(k => peak(of(id, k))).join(" | ")} |`);
	}
	return [...lines, ""];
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
				const verdicts = entry.untimed ? [`reference, ${vr.watch?.some(x => x.compiler === id && x.wall) ? "only its leaf edit in watch mode" : "not"} timed in this series`] : [...new Set(Object.keys(entry.scenarios).map(k => verdict(entry, k)))];
				lines.push(`| ${size} | ${variant} | ${results.versions[id].label} | ${cells.join(" | ")} | ${full?.complete && full.right && !entry.untimed ? mib(full.rss.median) : "—"} | ${watch("leaf")} | ${watch("hub")} | ${watch("hubType")} | ${idle ? percent(idle.share) : "—"} | ${verdicts.join("; ")} |`);
			}
		}
	}
	lines.push("");
	return lines;
}

/** How quiet the machine was, by `lib/quiet.mjs`. */
export const quietness = ({ others: o }) => {
	const again = `A build during which they used more than ${o.limit} does not count and was made again${o.again === undefined ? "" : `: ${o.again} of ${o.builds}`}.`;
	const busy = Math.max(o.during, o.before ?? 0, o.after ?? 0) > o.limit;
	const at = o.before === undefined ? `${o.during.toFixed(2)} cores at most` : `${o.before.toFixed(2)} cores before it, ${o.during.toFixed(2)} at most`;
	return `${busy ? "Not quiet" : "Quiet during the series"}: other programs used ${at} during the counted builds of one compiler in one scenario${o.after === undefined ? "" : `, and ${o.after.toFixed(2)} after it`}, by the kernel's count. ${again}`;
};

/** What of the kernel changes how long a page fault takes, and how many there are. */
function kernel({ protections, largePages }) {
	const off = Object.entries(protections).filter(([, state]) => state.startsWith("Vulnerable")).map(([name]) => name);
	const pages = largePages.allowed
		? `The programs could have large pages, which the system gives (${largePages.enabled}). They do not help every program alike.`
		: `No program had large pages, though the system would give them (${largePages.enabled}): most systems give none unasked, and they do not help every program alike.`;
	return `Kernel: its protections against weaknesses of the processor ${off.length > 0 ? `are off or not whole for ${off.join(", ")}, which makes page faults cheaper` : "are on"}. ${pages}`;
}

/** The turns of a series, each with its own load and speed of the machine. */
function turns({ turns, steady, versions }) {
	if (!turns) return [];
	const size = steady?.size;
	return [
		`Turns: each kind of build of one size is one turn of the machine, its compilers in random order in each round. **Compare times within a turn only**: the machine may have another speed in the next.${steady ? ` Its speed is that of one fixed program, Bloodmoon ${steady.program.commit.slice(0, 12)}, on the plain ${size} game, at the beginning and the end of each turn. A turn in which it moved by more than a tenth was taken again.` : ""}`,
		"",
		"| Size | Turn | Began, UTC | Load before, after | Cores used by others, at most | Builds, of them made again | The fixed program |",
		"|---|---|---|---|---|---|---|",
		...turns.map(t => `| ${t.size} | ${SCENARIOS[t.kind] ?? t.kind} | ${t.started.slice(0, 16).replace("T", " ")} | ${t.load.before.one.toFixed(2)}, ${t.load.after.one.toFixed(2)} | ${t.others?.toFixed(2) ?? "—"} | ${t.builds > 0 ? `${t.builds}, ${t.again}` : "—"} | ${t.steady?.length ? t.steady.map(p => `${s(p.wall)} s${p.ghz ? ` at ${p.ghz.toFixed(2)} GHz` : ""}`).join(", ") : "—"} |`),
		"",
		...turns.filter(t => t.folders).flatMap(t => Object.entries(t.folders).map(([variant, of]) =>
			`Before the ${t.size} builds without a change, ${variant}: files of the project that changed less than 2 s before the last build that had something to do, so that a compiler may have to read them again: ${Object.entries(of).map(([id, { files, young }]) => `${versions[id].label} ${young} of ${files}`).join(", ")}.`)).flatMap(line => [line, ""]),
	];
}

/** How many builds of each compiler were made again, so that anybody sees whether that favours one. */
function madeAgain(results) {
	if (!results.machine.others?.again) return [];
	const each = Object.entries(results.versions).flatMap(([id, { label }]) => {
		const all = Object.values(results.sizes).flatMap(z => Object.values(z.variants).flatMap(vr => Object.values(vr[id]?.scenarios ?? {}).flatMap(r => r.runs)));
		return all.length === 0 ? [] : [`${label} ${all.filter(b => b.disturbed).length} of ${all.length}`];
	});
	return [`Builds that did not count and were made again, as other programs were at work: ${each.join(", ")}.`, ""];
}

/** What the compilers with a reference left after an edit against what they write from nothing (`--afresh`). */
function afresh(results) {
	const each = Object.entries(results.sizes).flatMap(([size, { afresh }]) =>
		Object.entries(afresh ?? {}).flatMap(([kind, variants]) =>
			Object.entries(variants).flatMap(([variant, all]) => Object.entries(all).map(([id, r]) => ({ ...r, where: `${size}, ${variant}, ${results.versions[id].label}, ${SCENARIOS[kind].toLowerCase()}` }))),
		),
	);
	if (each.length === 0) return [];
	const other = each.filter(r => r.different > 0 || r.codes.some(Boolean));
	return [
		`After each kind of edit, what every program but roblox-ts left was compared with what it writes for the same source from nothing, ${each.length} times${other.length === 0 ? ": every file was the same." : `. Not the same: ${other.map(r => `${r.where}: ${r.different} of ${r.files} files${r.codes.some(Boolean) ? `, exit codes ${r.codes.join(", ")}` : ""}`).join("; ")}.`}`,
		"",
	];
}

/** Whether the machine kept its speed, by the fixed program of `lib/steady.mjs`. */
function steadiness({ steady }) {
	if (!steady?.points) return [];
	const { points, program, size } = steady;
	const [wall, cpu] = [drift(points, "wall"), drift(points, "cpu")];
	const times = points.map(p => `${s(p.wall)} s (${p.moment})`).join(", ");
	const by = `${percent(wall)} of wall and ${percent(cpu)} of CPU time`;
	const said = wall > TENTH || cpu > TENTH ? `**The machine did not keep its speed**: from its fastest to its slowest it took ${by} more. This series is to be taken again.` : `The machine kept its speed: from its fastest to its slowest it took ${by} more.`;
	return [`One fixed program, Bloodmoon ${program.commit.slice(0, 40)}, built the plain ${size} game in turns with the rest: ${times}. ${said} Times of another series are not to be compared with these.`, ""];
}

export function writeReport(results) {
	const lines = [];
	const m = results.machine;
	lines.push(`# Benchmark results, ${results.started.slice(0, 10)}`, "");
	lines.push(
		`Machine: ${m.host}, ${m.distro ?? m.os}, ${m.cpu}${m.clock ? ` with a clock of ${m.clock} MHz` : ""}, ${m.logicalCpus} logical CPUs${m.cgroupCpuLimit ? `, limited to ${m.cgroupCpuLimit} CPUs` : ""}, ${(m.memory / 2 ** 30).toFixed(0)} GiB. ${m.note}`,
		"",
		...(m.protections ? [kernel(m), ""] : []),
		...(m.load ? [`Load average at the start: ${m.load.one.toFixed(2)} / ${m.load.five.toFixed(2)} / ${m.load.fifteen.toFixed(2)}${m.loadAfter ? `${m.loadDuring ? `; when a build started: ${m.loadDuring.min.toFixed(2)} to ${m.loadDuring.max.toFixed(2)}` : ""}; at the end: ${m.loadAfter.one.toFixed(2)} / ${m.loadAfter.five.toFixed(2)} / ${m.loadAfter.fifteen.toFixed(2)}` : ""}. Each timed build also records the one-minute load when it started (in the JSON).`, ""] : []),
		`Runs: ${results.settings.runs} of each scenario${results.settings.nativeRuns > results.settings.runs ? ` with roblox-ts, and ${results.settings.nativeRuns} with every other program` : ""}, ${results.turns ? "in rounds" : "interleaved across compilers"}. Times are wall seconds and CPU seconds of the whole process tree; memory is the peak resident memory of the tree, in MiB. Median, then the range.${results.settings.slot ? " The warm-ups, each scenario (its rounds, interleaved) and each round of watch mode ran while the machine's queue held back every other build; work outside the queue could still run." : ""}`,
		"",
	);
	lines.push(...madeAgain(results), ...afresh(results));
	if (results.notKept) lines.push(`**Not a series to keep**: ${results.notKept.join("; ")}.`, "");
	lines.push(...steadiness(results), ...turns(results));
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
				if (entry.kept) {
					lines.push(`| ${results.versions[id].label} | ${entry.kept.steps} builds, the same edits | not timed | — | — | reference, built on ${entry.kept.made.slice(0, 10)} |`);
				}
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
				lines.push(`Watch mode, from saving the file to its Luau being written.${results.settings.watch === "together" ? " All the watchers of a variant ran at once, and each edit was given to one after the other. The output after each edit is compared with that of the reference's own watcher, where it ran." : ""}`, "", "| Compiler | Edit | Seconds | CPU s | Output |", "|---|---|---|---|---|");
				for (const w of vr.watch) {
					if (w.edit === "idle") lines.push(`| ${results.versions[w.compiler].label} | none, for ${w.window.toFixed(0)} s | — | ${s(w.cpu)} | ${percent(w.share)} of one core |`);
					else lines.push(`| ${results.versions[w.compiler].label} | ${WATCH_EDITS[w.edit] ?? w.edit} | ${w.wall ? range(w.wall) : "—"} | ${w.cpu ? range(w.cpu) : "—"} | ${[w.check ? (w.check.unexplained + w.check.missing + w.check.extra > 0 ? "**wrong**: " : "") + counts(w.check) : results.versions[w.compiler] && vr[w.compiler]?.reference ? "output not compared" : "", w.note].filter(Boolean).join("; ")} |`);
				}
				lines.push("");
				lines.push(...watchMemory(vr.watch, results));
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
					if (documented.length > 0) lines.push(`${label}: files that differ from ${ref} only in ways it documents: ${list(documented)}`, "");
				}
				if (entry.lune) lines.push(`${results.versions[id].label} in Lune: server ${entry.lune.server.ok ? "started" : `failed (${entry.lune.server.error})`}, client ${entry.lune.client.ok ? "started" : `failed (${entry.lune.client.error})`}.`, "");
			}
		}
	}
	return lines.join("\n") + "\n";
}
