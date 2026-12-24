import { AbilityId } from "./ids";

export type TargetingMode = "self" | "direction" | "point" | "area";

export interface AbilityDefinition {
	readonly id: AbilityId;
	readonly name: string;
	readonly description: string;
	readonly cooldown: number;
	readonly targeting: TargetingMode;
	readonly range: number;
	readonly power: number;
	readonly radius?: number;
	readonly appliesEffect?: StatusEffectName;
}

export type StatusEffectName = "burning" | "chilled" | "poisoned" | "shielded" | "hasted" | "stunned";

export interface StatusEffectInfo {
	readonly name: StatusEffectName;
	readonly duration: number;
	readonly stacks: number;
	readonly source?: number;
}
