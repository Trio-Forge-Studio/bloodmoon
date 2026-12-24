import { EnemyKindId, ItemId, QuestId } from "./ids";

export type ObjectiveSpec =
	| { readonly type: "defeat"; readonly enemy?: EnemyKindId; readonly count: number }
	| { readonly type: "collect"; readonly item: ItemId; readonly count: number }
	| { readonly type: "survive"; readonly waves: number }
	| { readonly type: "spend"; readonly coins: number }
	| { readonly type: "equip"; readonly item: ItemId };

export type ObjectiveType = ObjectiveSpec["type"];

export interface QuestReward {
	readonly coins?: number;
	readonly experience?: number;
	readonly items?: ReadonlyArray<{ readonly item: ItemId; readonly amount: number }>;
}

export type QuestCadence = "story" | "daily" | "weekly";

export interface QuestDefinition {
	readonly id: QuestId;
	readonly title: string;
	readonly summary: string;
	readonly cadence: QuestCadence;
	readonly objectives: ReadonlyArray<ObjectiveSpec>;
	readonly reward: QuestReward;
	readonly requires?: ReadonlyArray<QuestId>;
	readonly minLevel?: number;
}

export interface QuestState {
	readonly id: QuestId;
	readonly progress: ReadonlyArray<number>;
	readonly startedAt: number;
	readonly completed: boolean;
	readonly claimed: boolean;
}
