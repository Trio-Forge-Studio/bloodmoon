// The results of some of the compilers of a series, as results of their own: `node benchmark/report.mjs --only a,b FILE`. No figure of a build is
// made again. What is said of the series as a whole, how many builds there were and how busy the machine was, is worked out from the builds kept.
import { LIMIT, during } from "./quiet.mjs";
import { quietness } from "./report.mjs";

/** `results` with the compilers of `ids` alone, and the variants and settings that these have. */
export function only(results, ids) {
	const kept = id => ids.includes(id);
	const pick = (object, test) => Object.fromEntries(Object.entries(object).filter(([key, value]) => test(key, value)));
	const sizes = Object.fromEntries(
		Object.entries(results.sizes).map(([size, sr]) => {
			const variants = pick(
				Object.fromEntries(Object.entries(sr.variants).map(([variant, vr]) => [variant, { ...pick(vr, kept), ...(vr.watch && { watch: vr.watch.filter(w => kept(w.compiler)) }) }])),
				(_, vr) => Object.keys(vr).some(kept),
			);
			const there = variant => variant in variants;
			const afresh = sr.afresh && Object.fromEntries(Object.entries(sr.afresh).map(([kind, all]) => [kind, Object.fromEntries(Object.entries(pick(all, there)).map(([variant, each]) => [variant, pick(each, kept)]))]));
			return [size, { ...sr, files: pick(sr.files, there), ...(afresh && { afresh }), variants }];
		}),
	);
	const turns = results.turns.map(turn => {
		const each = Object.values(sizes[turn.size].variants).flatMap(vr => Object.keys(vr).filter(kept).map(id => vr[id].scenarios[turn.kind]?.runs)).filter(Boolean);
		if (each.length === 0) return turn;
		const others = Math.max(0, ...each.map(builds => during(builds.filter(b => !b.disturbed)) ?? 0));
		const folders = turn.folders && pick(Object.fromEntries(Object.entries(turn.folders).map(([variant, of]) => [variant, pick(of, kept)])), (_, of) => Object.keys(of).length > 0);
		return { ...turn, ...(folders && { folders }), others, builds: each.flat().length, again: each.flat().filter(b => b.disturbed).length };
	});
	const others = { limit: LIMIT, during: Math.max(0, ...turns.map(t => t.others ?? 0)), builds: turns.reduce((n, t) => n + t.builds, 0), again: turns.reduce((n, t) => n + t.again, 0) };
	const machine = { ...results.machine, others };
	return {
		...results,
		machine: { ...machine, note: quietness(machine) },
		versions: pick(results.versions, kept),
		settings: { ...results.settings, variants: results.settings.variants.filter(v => Object.values(sizes).some(sr => v in sr.variants)), compilers: results.settings.compilers.filter(kept) },
		sizes,
		turns,
	};
}
