import { GAME } from "../../config/game";
import { itemId, slotKey } from "../../types/ids";
import { ItemStack } from "../../types/items";
import { PlayerData } from "../../types/player-data";
import { Settings } from "../../types/settings";

export const DEFAULT_SETTINGS: Settings = {
	musicVolume: 0.6,
	effectsVolume: 0.8,
	cameraShake: true,
	damageNumbers: true,
	showTips: true,
	keybinds: {},
};

/** What a new player starts with: a weapon in hand and a few tonics. */
const STARTER_KIT: ReadonlyArray<readonly [id: string, amount: number]> = [
	["rusted_blade", 1],
	["small_tonic", 3],
];

export function createDefaultData(at = os.time()): PlayerData {
	const inventory = STARTER_KIT.map(([id, amount], index): ItemStack => ({ key: slotKey(index + 1), item: itemId(id), amount }));
	return {
		version: GAME.dataVersion,
		wallet: { coins: 100, gems: 0 },
		progression: { level: 1, experience: 0, prestige: 0 },
		inventory,
		equipment: { weapon: slotKey(1) },
		nextSlotKey: inventory.size() + 1,
		quests: [],
		completedQuests: [],
		achievements: [],
		purchases: {},
		lifetime: { kills: 0, deaths: 0, wavesCleared: 0, roundsWon: 0, coinsEarned: 0, playTime: 0 },
		settings: DEFAULT_SETTINGS,
		discovered: inventory.map((stack) => stack.item),
		lastLogin: at,
		loginStreak: 1,
	};
}
