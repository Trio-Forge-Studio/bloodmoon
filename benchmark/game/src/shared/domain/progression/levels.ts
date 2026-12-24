import { experienceForLevel, MAX_LEVEL } from "../../config/levels";
import { Progression } from "../../types/player-data";

export interface ExperienceOutcome {
	readonly progression: Progression;
	readonly levelsGained: number;
	/** Each level reached, in order. */
	readonly reached: ReadonlyArray<number>;
}

/** Adds experience, carrying any surplus into the following levels. At the top level it is kept, not wasted. */
export function applyExperience(progression: Progression, amount: number): ExperienceOutcome {
	let { level, experience } = progression;
	experience += math.max(0, amount);
	const reached = new Array<number>();
	while (level < MAX_LEVEL) {
		const needed = experienceForLevel(level);
		if (experience < needed) break;
		experience -= needed;
		level++;
		reached.push(level);
	}
	return { progression: { ...progression, level, experience }, levelsGained: reached.size(), reached };
}

export function totalExperienceAt(level: number) {
	let total = 0;
	for (let l = 1; l < math.min(level, MAX_LEVEL); l++) total += experienceForLevel(l);
	return total;
}

/** Prestige starts over at level one with a permanent bonus to what is earned. */
export function prestige(progression: Progression): Progression | undefined {
	if (progression.level < MAX_LEVEL) return undefined;
	return { level: 1, experience: 0, prestige: progression.prestige + 1 };
}

export function experienceMultiplier(progression: Progression) {
	return 1 + 0.1 * progression.prestige;
}
