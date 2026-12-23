import { QuestId } from "../../types/ids";
import { QuestDefinition } from "../../types/quests";
import { PlayerData } from "../../types/player-data";
import { QUESTS } from "../../config/quests";
import { Result, err, ok } from "../../util/result";

export type QuestBlock =
	| { readonly reason: "level"; readonly needed: number }
	| { readonly reason: "requires"; readonly missing: ReadonlyArray<QuestId> }
	| { readonly reason: "active" }
	| { readonly reason: "done" };

export function checkAvailable(data: PlayerData, quest: QuestDefinition): Result<QuestDefinition, QuestBlock> {
	if (data.quests.some((state) => state.id === quest.id)) return err({ reason: "active" });
	if (quest.cadence === "story" && data.completedQuests.includes(quest.id)) return err({ reason: "done" });
	if (quest.minLevel !== undefined && data.progression.level < quest.minLevel) {
		return err({ reason: "level", needed: quest.minLevel });
	}
	const missing = (quest.requires ?? []).filter((id) => !data.completedQuests.includes(id));
	if (!missing.isEmpty()) return err({ reason: "requires", missing });
	return ok(quest);
}

/** Story quests the player could start right now, in the order they were defined. */
export function availableStory(data: PlayerData): QuestDefinition[] {
	const found = new Array<QuestDefinition>();
	for (const [, quest] of QUESTS) {
		if (quest.cadence === "story" && checkAvailable(data, quest).ok) found.push(quest);
	}
	return found;
}

export function describeBlock(block: QuestBlock): string {
	switch (block.reason) {
		case "level":
			return `Reach level ${block.needed}`;
		case "requires":
			return `Finish ${block.missing.map((id) => QUESTS.get(id)?.title ?? id).join(", ")} first`;
		case "active":
			return "Already in progress";
		case "done":
			return "Already finished";
	}
}
