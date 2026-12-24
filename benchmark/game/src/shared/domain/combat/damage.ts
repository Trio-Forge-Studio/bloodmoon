import { AbilityId } from "../../types/ids";
import { DamageInfo, DamageKind } from "../../types/combat";
import { StatusEffectName } from "../../types/abilities";
import { Stats } from "../../types/stats";
import { Rng } from "../../util/random";

/** Which status effect's resistance also resists a kind of damage. */
export const KIND_EFFECT: { readonly [K in DamageKind]?: StatusEffectName } = {
	fire: "burning",
	frost: "chilled",
	poison: "poisoned",
};

export type Resistances = Partial<Record<StatusEffectName, number>>;

export interface OutgoingHit {
	readonly base: number;
	readonly kind: DamageKind;
	readonly power?: number;
	readonly source?: number;
	readonly ability?: AbilityId;
}

/** The share of physical damage that gets through `defense`: 100 defense halves it. */
export function mitigation(defense: number): number {
	return 100 / (100 + math.max(0, defense));
}

export function critChanceOf(stats: Stats): number {
	return math.clamp(stats.critChance + stats.luck * 0.002, 0, 0.75);
}

export function rollOutgoing(rng: Rng, hit: OutgoingHit, stats: Stats): DamageInfo {
	const raw = (hit.base + stats.attack * 0.5) * (hit.power ?? 1);
	const critical = rng.chance(critChanceOf(stats));
	const amount = critical ? raw * stats.critDamage : raw;
	return { amount: math.max(1, math.floor(amount)), kind: hit.kind, critical, source: hit.source, ability: hit.ability };
}

/** What is left of `info` once it meets the defender's defense and resistances. */
export function resolveIncoming(info: DamageInfo, defense: number, resistances?: Resistances): number {
	if (info.kind === "true") return info.amount;
	const effect = KIND_EFFECT[info.kind];
	const resisted = effect !== undefined ? (resistances?.[effect] ?? 0) : 0;
	const armour = info.kind === "physical" ? mitigation(defense) : 1;
	return math.max(0, math.floor(info.amount * armour * (1 - math.clamp(resisted, 0, 1)) + 0.5));
}

export function scaleDamage(info: DamageInfo, scale: number): DamageInfo {
	return { ...info, amount: math.max(0, math.floor(info.amount * scale)) };
}

export function kindOfTags(tags: ReadonlyArray<string> | undefined): DamageKind {
	if (tags === undefined) return "physical";
	if (tags.includes("fire")) return "fire";
	if (tags.includes("frost")) return "frost";
	if (tags.includes("poison")) return "poison";
	return "physical";
}
