import { AchievementId, ItemId, QuestId } from "./ids";
import { Equipment, ItemStack } from "./items";
import { QuestState } from "./quests";
import { Settings } from "./settings";

export interface Wallet {
	readonly coins: number;
	readonly gems: number;
}

export interface Progression {
	readonly level: number;
	readonly experience: number;
	readonly prestige: number;
}

export interface Lifetime {
	readonly kills: number;
	readonly deaths: number;
	readonly wavesCleared: number;
	readonly roundsWon: number;
	readonly coinsEarned: number;
	readonly playTime: number;
}

export interface PlayerData {
	readonly version: number;
	readonly wallet: Wallet;
	readonly progression: Progression;
	readonly inventory: ReadonlyArray<ItemStack>;
	readonly equipment: Equipment;
	readonly nextSlotKey: number;
	readonly quests: ReadonlyArray<QuestState>;
	readonly completedQuests: ReadonlyArray<QuestId>;
	readonly achievements: ReadonlyArray<AchievementId>;
	readonly purchases: { readonly [rotation: string]: { readonly [offer: string]: number } };
	readonly lifetime: Lifetime;
	readonly settings: Settings;
	readonly discovered: ReadonlyArray<ItemId>;
	readonly lastLogin: number;
	readonly loginStreak: number;
}
