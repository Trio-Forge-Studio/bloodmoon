import { atom, computed } from "@rbxts/charm";
import { RoundPhase, RoundSummary } from "../../shared/types/rounds";
import { EnemySnapshot } from "../../shared/types/enemies";
import { HitReport } from "../../shared/types/combat";
import { StatusEffectInfo } from "../../shared/types/abilities";

export const phase = atom<RoundPhase>({ name: "lobby", playersNeeded: 1 });

export const lastSummary = atom<RoundSummary | undefined>(undefined);

export const enemies = atom<ReadonlyArray<EnemySnapshot>>([]);

export const recentHits = atom<ReadonlyArray<HitReport>>([]);

export const myEffects = atom<ReadonlyArray<StatusEffectInfo>>([]);

export const inCombat = computed(() => {
	const current = phase();
	return current.name === "wave";
});

export const phaseDeadline = computed(() => {
	const current = phase();
	switch (current.name) {
		case "intermission":
		case "breather":
		case "results":
			return current.endsAt;
		default:
			return undefined;
	}
});

export const bossAlive = computed(() => enemies().some((enemy) => enemy.maxHealth >= 1000));

export function pushHit(report: HitReport) {
	recentHits((hits) => {
		const kept = [...hits, report];
		while (kept.size() > 20) kept.shift();
		return kept;
	});
}
