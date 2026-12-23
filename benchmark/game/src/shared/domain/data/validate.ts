import { t } from "@rbxts/t";
import { PlayerData } from "../../types/player-data";

const count = t.intersection(t.integer, t.numberMin(0));

const itemStack = t.strictInterface({
	key: count,
	item: t.string,
	amount: t.intersection(t.integer, t.numberMin(1)),
	quality: t.optional(t.numberConstrained(0, 1)),
});

const questState = t.interface({
	id: t.string,
	progress: t.array(t.number),
	startedAt: t.number,
	completed: t.boolean,
	claimed: t.boolean,
});

const settings = t.interface({
	musicVolume: t.numberConstrained(0, 1),
	effectsVolume: t.numberConstrained(0, 1),
	cameraShake: t.boolean,
	damageNumbers: t.boolean,
	showTips: t.boolean,
	keybinds: t.map(t.string, t.string),
});

const FIELDS = {
	version: count,
	wallet: t.interface({ coins: count, gems: count }),
	progression: t.interface({ level: t.intersection(t.integer, t.numberMin(1)), experience: t.numberMin(0), prestige: count }),
	inventory: t.array(itemStack),
	equipment: t.map(t.string, count),
	nextSlotKey: count,
	quests: t.array(questState),
	completedQuests: t.array(t.string),
	achievements: t.array(t.string),
	purchases: t.map(t.string, t.map(t.string, count)),
	lifetime: t.map(t.string, t.number),
	settings,
	discovered: t.array(t.string),
	lastLogin: t.number,
	loginStreak: count,
};

const playerData = t.interface(FIELDS);

export function isPlayerData(value: unknown): value is PlayerData {
	if (!playerData(value)) return false;
	// Two stacks may never share a key, and every key must be below the next one handed out.
	const data = value as unknown as PlayerData;
	const keys = new Set<number>();
	for (const stack of data.inventory) {
		if (keys.has(stack.key) || stack.key >= data.nextSlotKey) return false;
		keys.add(stack.key);
	}
	for (const [, key] of pairs(data.equipment)) if (!keys.has(key)) return false;
	return true;
}

/** Why data does not validate, for logs. */
export function explainInvalid(value: unknown): string | undefined {
	if (!typeIs(value, "table")) return "not a table";
	const record = value as Record<string, unknown>;
	const wrong = new Array<string>();
	for (const [field, check] of pairs(FIELDS)) if (!check(record[field])) wrong.push(field);
	return wrong.isEmpty() ? undefined : `bad fields: ${wrong.join(", ")}`;
}
