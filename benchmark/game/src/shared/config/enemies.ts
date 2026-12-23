import { EnemyKindId, enemyKindId, itemId } from "../types/ids";
import { EnemyBehaviour, EnemyDefinition } from "../types/enemies";
import { EXTRA_ENEMIES } from "./content";

const BASE: ReadonlyArray<EnemyDefinition> = [
	{
		id: enemyKindId("husk"),
		name: "Husk",
		behaviour: "melee",
		health: 40,
		damage: 6,
		speed: 12,
		attackRange: 4,
		attackCooldown: 1.2,
		experience: 5,
		coins: [1, 3],
		loot: [{ item: itemId("bone_shard"), chance: 0.4, min: 1, max: 2 }],
		modelName: "Husk",
	},
	{
		id: enemyKindId("cinder_imp"),
		name: "Cinder Imp",
		behaviour: "swarm",
		health: 18,
		damage: 4,
		speed: 20,
		attackRange: 3,
		attackCooldown: 0.8,
		experience: 3,
		coins: [0, 2],
		loot: [{ item: itemId("ember_core"), chance: 0.1, min: 1, max: 1 }],
		resistances: { burning: 1 },
		modelName: "Imp",
	},
	{
		id: enemyKindId("bog_archer"),
		name: "Bog Archer",
		behaviour: "ranged",
		health: 30,
		damage: 9,
		speed: 10,
		attackRange: 45,
		attackCooldown: 2,
		experience: 8,
		coins: [2, 5],
		loot: [
			{ item: itemId("small_tonic"), chance: 0.15, min: 1, max: 1 },
			{ item: itemId("bone_shard"), chance: 0.3, min: 1, max: 3 },
		],
		resistances: { poisoned: 0.5 },
		modelName: "Archer",
	},
	{
		id: enemyKindId("stone_warden"),
		name: "Stone Warden",
		behaviour: "tank",
		health: 220,
		damage: 18,
		speed: 7,
		attackRange: 6,
		attackCooldown: 2.5,
		experience: 30,
		coins: [10, 20],
		loot: [{ item: itemId("star_iron"), chance: 0.05, min: 1, max: 1 }],
		resistances: { chilled: 0.5, stunned: 0.75 },
		modelName: "Warden",
	},
	{
		id: enemyKindId("lantern_wraith"),
		name: "Lantern Wraith",
		behaviour: "boss",
		health: 2500,
		damage: 35,
		speed: 14,
		attackRange: 12,
		attackCooldown: 3,
		experience: 400,
		coins: [150, 250],
		loot: [
			{ item: itemId("shadow_silk"), chance: 1, min: 2, max: 4 },
			{ item: itemId("lantern_of_dusk"), chance: 0.02, min: 1, max: 1 },
			{ item: itemId("phoenix_ash"), chance: 0.1, min: 1, max: 1 },
		],
		resistances: { stunned: 1, burning: 0.5 },
		modelName: "Wraith",
	},
];

export const ENEMIES: ReadonlyMap<EnemyKindId, EnemyDefinition> = new Map(
	[...BASE, ...EXTRA_ENEMIES].map((enemy) => [enemy.id, enemy] as const),
);

export function getEnemy(id: EnemyKindId) {
	return ENEMIES.get(id);
}

export function enemiesWithBehaviour(behaviour: EnemyBehaviour): EnemyDefinition[] {
	const found = new Array<EnemyDefinition>();
	for (const [, enemy] of ENEMIES) if (enemy.behaviour === behaviour) found.push(enemy);
	return found;
}
