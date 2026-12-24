import { QuestId, enemyKindId, itemId, questId } from "../types/ids";
import { QuestDefinition } from "../types/quests";
import { EXTRA_QUESTS } from "./content";

const STORY: QuestDefinition[] = [
	{
		id: questId("first_light"),
		title: "First Light",
		summary: "Clear your first wave.",
		cadence: "story",
		objectives: [{ type: "survive", waves: 1 }],
		reward: { coins: 50, experience: 20 },
	},
	{
		id: questId("husk_hunter"),
		title: "Husk Hunter",
		summary: "Put twenty husks back to rest.",
		cadence: "story",
		objectives: [{ type: "defeat", enemy: enemyKindId("husk"), count: 20 }],
		reward: { coins: 120, experience: 60, items: [{ item: itemId("leather_vest"), amount: 1 }] },
		requires: [questId("first_light")],
	},
	{
		id: questId("gather_embers"),
		title: "Gather Embers",
		summary: "Collect ember cores from imps.",
		cadence: "story",
		objectives: [{ type: "collect", item: itemId("ember_core"), count: 5 }],
		reward: { coins: 200, items: [{ item: itemId("ember_saber"), amount: 1 }] },
		requires: [questId("husk_hunter")],
		minLevel: 5,
	},
	{
		id: questId("dress_the_part"),
		title: "Dress the Part",
		summary: "Wear a Warden Helm.",
		cadence: "story",
		objectives: [{ type: "equip", item: itemId("warden_helm") }],
		reward: { experience: 100 },
		minLevel: 8,
	},
	{
		id: questId("the_wraith"),
		title: "The Wraith",
		summary: "Defeat the Lantern Wraith.",
		cadence: "story",
		objectives: [{ type: "defeat", enemy: enemyKindId("lantern_wraith"), count: 1 }],
		reward: { coins: 1000, experience: 800 },
		requires: [questId("gather_embers")],
		minLevel: 15,
	},
];

const DAILY: QuestDefinition[] = [
	{
		id: questId("daily_slayer"),
		title: "Daily Slayer",
		summary: "Defeat fifty enemies of any kind.",
		cadence: "daily",
		objectives: [{ type: "defeat", count: 50 }],
		reward: { coins: 150, experience: 50 },
	},
	{
		id: questId("daily_shopper"),
		title: "Window Shopping",
		summary: "Spend 300 coins.",
		cadence: "daily",
		objectives: [{ type: "spend", coins: 300 }],
		reward: { experience: 80 },
	},
	{
		id: questId("daily_endurance"),
		title: "Endurance",
		summary: "Survive ten waves.",
		cadence: "daily",
		objectives: [{ type: "survive", waves: 10 }],
		reward: { coins: 250 },
	},
];

const WEEKLY: QuestDefinition[] = [
	{
		id: questId("weekly_marathon"),
		title: "Marathon",
		summary: "Survive sixty waves and defeat five hundred enemies.",
		cadence: "weekly",
		objectives: [
			{ type: "survive", waves: 60 },
			{ type: "defeat", count: 500 },
		],
		reward: { coins: 2000, experience: 1000, items: [{ item: itemId("phoenix_ash"), amount: 1 }] },
	},
];

export const QUESTS: ReadonlyMap<QuestId, QuestDefinition> = new Map(
	[...STORY, ...DAILY, ...WEEKLY, ...EXTRA_QUESTS].map((quest) => [quest.id, quest]),
);

export const DAILY_QUEST_COUNT = 2;
