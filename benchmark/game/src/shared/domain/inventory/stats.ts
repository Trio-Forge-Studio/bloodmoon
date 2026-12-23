import { SET_BONUSES } from "../../config/armor";
import { BASE_STATS, PartialStats, StatModifier, StatName, Stats } from "../../types/stats";
import { PlayerData } from "../../types/player-data";
import { equippedDefinitions } from "./equipment";

const LEVEL_GROWTH: PartialStats = { maxHealth: 4, attack: 0.8, defense: 0.3 };

/** Turns a bag of stats into flat modifiers from one source. */
export function modifiersOf(stats: PartialStats, source: string, kind: StatModifier["kind"] = "flat"): StatModifier[] {
	const list = new Array<StatModifier>();
	for (const [stat, amount] of pairs(stats)) list.push({ stat, amount, kind, source });
	return list;
}

/** Flat modifiers first, then percentages of the result, as players expect from tooltips. */
export function applyModifiers(base: Readonly<Stats>, modifiers: ReadonlyArray<StatModifier>): Stats {
	const flat = { ...base };
	const percent: Partial<Record<StatName, number>> = {};
	for (const { stat, kind, amount } of modifiers) {
		if (kind === "flat") flat[stat] += amount;
		else percent[stat] = (percent[stat] ?? 0) + amount;
	}
	for (const [stat, amount] of pairs(percent)) flat[stat] *= 1 + amount;
	flat.critChance = math.clamp(flat.critChance, 0, 1);
	flat.speed = math.max(flat.speed, 4);
	flat.maxHealth = math.max(1, math.floor(flat.maxHealth));
	return flat;
}

export function gearModifiers(data: Pick<PlayerData, "equipment" | "inventory">): StatModifier[] {
	const modifiers = new Array<StatModifier>();
	const sets = new Map<string, number>();
	for (const [slot, definition] of equippedDefinitions(data)) {
		for (const modifier of modifiersOf(definition.stats, `gear:${slot}`)) modifiers.push(modifier);
		if (definition.kind === "armor" && definition.setName !== undefined) {
			sets.set(definition.setName, (sets.get(definition.setName) ?? 0) + 1);
		}
	}
	for (const [setName, worn] of sets) {
		const bonuses = SET_BONUSES[setName];
		if (!bonuses) continue;
		// Only the largest threshold reached applies.
		let best: PartialStats | undefined;
		let bestAt = 0;
		for (const [threshold, bonus] of bonuses) {
			if (worn >= threshold && threshold > bestAt) {
				best = bonus;
				bestAt = threshold;
			}
		}
		if (best) for (const modifier of modifiersOf(best, `set:${setName}`)) modifiers.push(modifier);
	}
	return modifiers;
}

export function computeStats(
	data: Pick<PlayerData, "equipment" | "inventory" | "progression">,
	buffs: ReadonlyArray<StatModifier> = [],
): Stats {
	const levels = data.progression.level - 1;
	const growth = new Array<StatModifier>();
	for (const [stat, perLevel] of pairs(LEVEL_GROWTH)) growth.push({ stat, kind: "flat", amount: perLevel * levels, source: "level" });
	return applyModifiers(BASE_STATS, [...growth, ...gearModifiers(data), ...buffs]);
}

/** What changes between two sets of stats, for "+5 attack" lines in tooltips. */
export function diffStats(before: Stats, after: Stats): PartialStats {
	const diff: PartialStats = {};
	for (const [stat, value] of pairs(after)) {
		const delta = value - before[stat];
		if (math.abs(delta) > 1e-6) diff[stat] = delta;
	}
	return diff;
}
