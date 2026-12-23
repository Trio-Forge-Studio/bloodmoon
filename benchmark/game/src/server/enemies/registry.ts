import { EnemyBehaviour } from "../../shared/types/enemies";
import { EnemyBrain } from "./brain";
import { EnemyRecord } from "./enemy-record";
import { BossBrain } from "./behaviours/boss";
import { MeleeBrain } from "./behaviours/melee";
import { RangedBrain } from "./behaviours/ranged";
import { SwarmBrain } from "./behaviours/swarm";
import { TankBrain } from "./behaviours/tank";
import { CUSTOM_BRAINS } from "../content/brains";

type BrainFactory = (record: EnemyRecord) => EnemyBrain;

const FACTORIES: { readonly [B in EnemyBehaviour]: BrainFactory } = {
	melee: (record) => new MeleeBrain(record),
	ranged: (record) => new RangedBrain(record),
	swarm: (record) => new SwarmBrain(record),
	tank: (record) => new TankBrain(record),
	boss: (record) => new BossBrain(record),
};

export function createBrain(record: EnemyRecord): EnemyBrain {
	const custom = CUSTOM_BRAINS.get(record.definition.id);
	return custom ? custom(record) : FACTORIES[record.definition.behaviour](record);
}
