import { StatusEffectName } from "../types/abilities";
import { DamageKind } from "../types/combat";

export interface StatusEffectConfig {
	readonly displayName: string;
	readonly duration: number;
	readonly maxStacks: number;
	readonly tickInterval?: number;
	readonly tickDamage?: number;
	readonly damageKind?: DamageKind;
	readonly speedMultiplier?: number;
	readonly color: Color3;
}

export const STATUS_EFFECTS: { readonly [N in StatusEffectName]: StatusEffectConfig } = {
	burning: {
		displayName: "Burning",
		duration: 4,
		maxStacks: 3,
		tickInterval: 0.5,
		tickDamage: 3,
		damageKind: "fire",
		color: Color3.fromRGB(255, 120, 40),
	},
	chilled: { displayName: "Chilled", duration: 3, maxStacks: 1, speedMultiplier: 0.6, color: Color3.fromRGB(120, 200, 255) },
	poisoned: {
		displayName: "Poisoned",
		duration: 8,
		maxStacks: 5,
		tickInterval: 1,
		tickDamage: 2,
		damageKind: "poison",
		color: Color3.fromRGB(120, 220, 80),
	},
	shielded: { displayName: "Shielded", duration: 6, maxStacks: 1, color: Color3.fromRGB(240, 240, 160) },
	hasted: { displayName: "Hasted", duration: 5, maxStacks: 1, speedMultiplier: 1.4, color: Color3.fromRGB(250, 250, 250) },
	stunned: { displayName: "Stunned", duration: 1.5, maxStacks: 1, speedMultiplier: 0, color: Color3.fromRGB(255, 230, 0) },
};
