import { EnemyKindId, ItemId } from "./ids";
import { StatusEffectName } from "./abilities";

export type EnemyBehaviour = "melee" | "ranged" | "swarm" | "tank" | "boss";

export interface LootEntry {
	readonly item: ItemId;
	readonly chance: number;
	readonly min: number;
	readonly max: number;
}

export interface EnemyDefinition {
	readonly id: EnemyKindId;
	readonly name: string;
	readonly behaviour: EnemyBehaviour;
	readonly health: number;
	readonly damage: number;
	readonly speed: number;
	readonly attackRange: number;
	readonly attackCooldown: number;
	readonly experience: number;
	readonly coins: readonly [min: number, max: number];
	readonly loot: ReadonlyArray<LootEntry>;
	readonly resistances?: Partial<Record<StatusEffectName, number>>;
	readonly modelName: string;
}

export interface EnemySnapshot {
	readonly id: number;
	readonly kind: EnemyKindId;
	readonly health: number;
	readonly maxHealth: number;
	readonly position: Vector3;
}
