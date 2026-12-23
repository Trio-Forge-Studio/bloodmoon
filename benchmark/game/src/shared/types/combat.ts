import { AbilityId } from "./ids";
import { StatusEffectName } from "./abilities";

export type DamageKind = "physical" | "fire" | "frost" | "poison" | "true";

export interface DamageInfo {
	readonly amount: number;
	readonly kind: DamageKind;
	readonly critical: boolean;
	readonly source?: number;
	readonly ability?: AbilityId;
}

export type HitTarget = { readonly type: "enemy"; readonly id: number } | { readonly type: "player"; readonly userId: number };

export interface HitReport {
	readonly target: HitTarget;
	readonly damage: number;
	readonly critical: boolean;
	readonly position: Vector3;
	readonly killed: boolean;
	readonly effect?: StatusEffectName;
}

export interface AttackRequest {
	readonly direction: Vector3;
	readonly origin: Vector3;
	readonly sequence: number;
}
