import { AbilityId, abilityId } from "../types/ids";
import { AbilityDefinition } from "../types/abilities";

const list: AbilityDefinition[] = [
	{
		id: abilityId("flame_arc"),
		name: "Flame Arc",
		description: "Sweep fire in front of you.",
		cooldown: 8,
		targeting: "direction",
		range: 10,
		power: 1.6,
		appliesEffect: "burning",
	},
	{
		id: abilityId("ground_slam"),
		name: "Ground Slam",
		description: "Knock down everything close.",
		cooldown: 12,
		targeting: "self",
		range: 0,
		radius: 12,
		power: 2.2,
		appliesEffect: "stunned",
	},
	{
		id: abilityId("frost_nova"),
		name: "Frost Nova",
		description: "Chill a circle around a point.",
		cooldown: 10,
		targeting: "point",
		range: 40,
		radius: 10,
		power: 1.2,
		appliesEffect: "chilled",
	},
	{
		id: abilityId("lantern_burst"),
		name: "Lantern Burst",
		description: "Let the lantern out, briefly.",
		cooldown: 20,
		targeting: "area",
		range: 45,
		radius: 18,
		power: 3.5,
		appliesEffect: "burning",
	},
	{
		id: abilityId("dash"),
		name: "Dash",
		description: "Move quickly in a direction.",
		cooldown: 4,
		targeting: "direction",
		range: 20,
		power: 0,
	},
];

export const ABILITIES: ReadonlyMap<AbilityId, AbilityDefinition> = new Map(list.map((a) => [a.id, a]));
export const DASH = abilityId("dash");
