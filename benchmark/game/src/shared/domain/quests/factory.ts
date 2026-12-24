import { QuestId } from "../../types/ids";
import { ObjectiveSpec, ObjectiveType, QuestDefinition } from "../../types/quests";
import {
	CollectObjective,
	DefeatObjective,
	EquipObjective,
	Objective,
	SpecOf,
	SpendObjective,
	SurviveObjective,
} from "./objective";

type Handlers = { readonly [T in ObjectiveType]: (spec: SpecOf<T>) => Objective };

const HANDLERS: Handlers = {
	defeat: (spec) => new DefeatObjective(spec),
	collect: (spec) => new CollectObjective(spec),
	survive: (spec) => new SurviveObjective(spec),
	spend: (spec) => new SpendObjective(spec),
	equip: (spec) => new EquipObjective(spec),
};

export function createObjective<S extends ObjectiveSpec>(spec: S): Objective {
	const handler = HANDLERS[spec.type] as (spec: S) => Objective;
	return handler(spec);
}

const cache = new Map<QuestId, ReadonlyArray<Objective>>();

/** The objectives of a quest, made once: definitions do not change while the game runs. */
export function objectivesOf(quest: QuestDefinition): ReadonlyArray<Objective> {
	let objectives = cache.get(quest.id);
	if (!objectives) {
		objectives = quest.objectives.map((spec) => createObjective(spec));
		cache.set(quest.id, objectives);
	}
	return objectives;
}
