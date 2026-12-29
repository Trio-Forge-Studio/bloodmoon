// node benchmark/generator/generate.mjs SIZE [--seed N] [--out DIR]
//
// Grows the hand-written game to a size by adding regions of the world, "biomes". Each biome is a
// feature as a studio would add one: its items, creatures with loot, quests that lead on from the
// previous biome's, shop offers, an arena, lore, codex pages, a brain per creature, a service, a
// controller and a shrine component. Biomes import each other (loot and quest chains cross
// them), and the indexes that gather them are imported by the core. What a biome holds, and the
// shape of its code, is drawn from a seeded random source: the same seed gives the same game.
//
// Output, under DIR: `src/` (every variant), `framework/` (services and controllers, which the
// plain variant takes without Flamework), `flamework/` and `plain/` (their components and wiring).
import fs from "node:fs";
import path from "node:path";

/** Source files per variant that each size aims at, the hand-written game included. */
export const SIZES = { small: 150, medium: 600, large: 2400 };

const GAME = path.resolve(import.meta.dirname, "../game");

function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

class Rng {
	constructor(seed) {
		this.next = mulberry32(seed);
	}
	int(min, max) {
		return min + Math.floor(this.next() * (max - min + 1));
	}
	pick(list) {
		return list[Math.floor(this.next() * list.length)];
	}
	chance(p) {
		return this.next() < p;
	}
	float(min, max, digits = 2) {
		return Number((min + this.next() * (max - min)).toFixed(digits));
	}
	shuffle(list) {
		const copy = [...list];
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(this.next() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	}
}

const PREFIXES = [
	"Ash", "Briar", "Cinder", "Dusk", "Ember", "Frost", "Gloam", "Hollow", "Iron", "Jade", "Kelp", "Lumen", "Mire",
	"Nettle", "Obsidian", "Pale", "Quartz", "Rust", "Salt", "Thorn", "Umber", "Vale", "Wisp", "Yew", "Zephyr", "Amber",
	"Bramble", "Coral", "Drift", "Fen", "Gale", "Haze", "Ivory", "Juniper", "Lichen", "Moss", "Night", "Opal", "Pine",
	"Rime", "Sable", "Tallow", "Verdant", "Willow", "Copper", "Basalt", "Cobalt", "Flint",
];
const SUFFIXES = [
	"marsh", "reach", "deep", "wilds", "spire", "barrens", "grove", "sound", "steppe", "cairn", "shelf", "crag",
	"basin", "hollow", "fells", "mire", "downs", "glade", "sweep", "waste",
];
const ELEMENTS = [
	{ name: "fire", kind: "fire", effect: "burning", color: [255, 120, 50] },
	{ name: "frost", kind: "frost", effect: "chilled", color: [120, 200, 255] },
	{ name: "poison", kind: "poison", effect: "poisoned", color: [120, 220, 80] },
	{ name: "stone", kind: "physical", effect: "stunned", color: [170, 160, 140] },
	{ name: "shadow", kind: "true", effect: "chilled", color: [110, 80, 160] },
];
const CREATURE_ADJECTIVES = [
	"Hungry", "Hollow", "Restless", "Gnarled", "Pale", "Feral", "Ashen", "Grim", "Weeping", "Lurking", "Brittle",
	"Howling", "Crooked", "Sunken", "Burrowing", "Molten", "Rimed", "Spined", "Hooded", "Twitching",
];
const CREATURE_NOUNS = [
	"Stalker", "Crawler", "Shade", "Warden", "Brute", "Wisp", "Hound", "Moth", "Toad", "Golem", "Leech", "Raven",
	"Beetle", "Lurker", "Revenant", "Serpent", "Mauler", "Gremlin", "Sentinel", "Harrier",
];
const WEAPON_NOUNS = { blade: ["Sabre", "Cutlass", "Falchion", "Kris"], hammer: ["Maul", "Mallet", "Flail"], bow: ["Recurve", "Shortbow", "Longbow"], staff: ["Rod", "Wand", "Crook"] };
const ARMOR_NOUNS = { head: ["Hood", "Helm", "Circlet", "Mask"], body: ["Vest", "Hauberk", "Mantle", "Cuirass"], trinket: ["Charm", "Locket", "Talisman", "Bead"] };
const CONSUMABLE_NOUNS = ["Tincture", "Draught", "Salve", "Elixir", "Brew"];
const MATERIAL_NOUNS = ["Shard", "Husk", "Resin", "Scale", "Ore", "Pith", "Dust", "Bloom"];
const QUEST_VERBS = ["Cull", "Gather", "Hold", "Clear", "Purge", "Recover", "Brave"];
const BEHAVIOURS = ["melee", "ranged", "swarm", "tank"];
const BRAIN_CLASS = { melee: "MeleeBrain", ranged: "RangedBrain", swarm: "SwarmBrain", tank: "TankBrain", boss: "BossBrain" };
const TRAITS = ["berserk", "skirmisher", "caller", "warden", "stalker", "plain"];

const kebab = text => text.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
const snake = text => kebab(text).replaceAll("-", "_");
const pascal = text => kebab(text).split("-").map(w => w[0].toUpperCase() + w.slice(1)).join("");
const camel = text => {
	const p = pascal(text);
	return p[0].toLowerCase() + p.slice(1);
};
const str = text => JSON.stringify(text);
const color = ([r, g, b]) => `Color3.fromRGB(${r}, ${g}, ${b})`;

/** Writes files under the output folder, counting them per layer. */
class Output {
	constructor(root) {
		this.root = root;
		this.counts = { src: 0, framework: 0, flamework: 0, plain: 0 };
	}
	write(layer, file, text) {
		const at = path.join(this.root, layer, file);
		fs.mkdirSync(path.dirname(at), { recursive: true });
		fs.writeFileSync(at, text.replace(/^\n/, ""));
		if (file.endsWith(".ts") || file.endsWith(".tsx")) this.counts[layer]++;
	}
}

function countCoreFiles() {
	let count = 0;
	const walk = dir => {
		for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, entry.name);
			if (entry.isDirectory()) walk(p);
			else if (/\.tsx?$/.test(entry.name)) count++;
		}
	};
	// The plain variant: the files that replace a core file at the same path count once.
	const seen = new Set();
	for (const layer of ["src", "framework", "plain"]) {
		const base = path.join(GAME, layer);
		const each = dir => {
			for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
				const p = path.join(dir, entry.name);
				if (entry.isDirectory()) each(p);
				else if (/\.tsx?$/.test(entry.name)) seen.add(path.relative(base, p));
			}
		};
		each(base);
	}
	count = seen.size;
	return count;
}

// ---------------------------------------------------------------------------------------------
// One biome's design, before any code is written.

function designBiome(rng, index, used) {
	let name;
	do {
		name = `${rng.pick(PREFIXES)}${rng.pick(SUFFIXES)}`;
		if (used.has(name)) name = `${name}${index}`;
	} while (used.has(name));
	used.add(name);
	const id = snake(name);
	const tier = 1 + Math.floor(index / 4);
	const element = rng.pick(ELEMENTS);
	const display = name[0].toUpperCase() + name.slice(1);
	const enemyCount = rng.int(3, 5);
	const enemies = [];
	const enemyNames = new Set();
	for (let e = 0; e < enemyCount; e++) {
		let enemyName;
		do enemyName = `${rng.pick(CREATURE_ADJECTIVES)} ${rng.pick(CREATURE_NOUNS)}`;
		while (enemyNames.has(enemyName));
		enemyNames.add(enemyName);
		const boss = e === enemyCount - 1 && rng.chance(0.35);
		enemies.push({
			name: enemyName,
			key: snake(enemyName),
			id: `${id}_${snake(enemyName)}`,
			behaviour: boss ? "boss" : rng.pick(BEHAVIOURS),
			trait: boss ? rng.pick(["berserk", "caller", "plain"]) : rng.pick(TRAITS),
			health: Math.round((boss ? 900 : rng.int(20, 160)) * (1 + tier * 0.35)),
			damage: Math.round(rng.int(4, 16) * (1 + tier * 0.25)),
			speed: rng.int(7, 20),
			attackRange: rng.int(3, 8),
			attackCooldown: rng.float(0.8, 2.6, 1),
			experience: Math.round(rng.int(3, 25) * (1 + tier * 0.4) * (boss ? 8 : 1)),
			coins: [rng.int(0, 3) * tier, rng.int(4, 9) * tier],
		});
	}
	const itemCount = rng.int(4, 8);
	const items = [];
	const itemNames = new Set();
	for (let i = 0; i < itemCount; i++) {
		const kind = i === 0 ? "material" : rng.pick(["weapon", "weapon", "armor", "armor", "consumable", "material"]);
		let item;
		do {
			if (kind === "weapon") {
				const weaponClass = rng.pick(Object.keys(WEAPON_NOUNS));
				item = { kind, weaponClass, name: `${display.replace(/[a-z]+$/, "")}${rng.pick(["en", "ish", "wrought", "born", ""])} ${rng.pick(WEAPON_NOUNS[weaponClass])}` };
			} else if (kind === "armor") {
				const slot = rng.pick(Object.keys(ARMOR_NOUNS));
				item = { kind, slot, name: `${display} ${rng.pick(ARMOR_NOUNS[slot])}` };
			} else if (kind === "consumable") {
				item = { kind, name: `${pascal(element.name)} ${rng.pick(CONSUMABLE_NOUNS)}` };
			} else item = { kind, name: `${display} ${rng.pick(MATERIAL_NOUNS)}` };
		} while (itemNames.has(item.name));
		itemNames.add(item.name);
		item.key = snake(item.name);
		item.id = `${id}_${item.key}`;
		item.rarity = Math.min(4, Math.max(0, rng.int(0, 2) + Math.floor(tier / 3)));
		items.push(item);
	}
	const questCount = rng.int(2, 4);
	return { index, name, id, display, tier, element, enemies, items, questCount, serviceKind: rng.pick(["weather", "bounty", "merchant"]), cardStyle: rng.pick(["compact", "detailed", "banner"]) };
}

// ---------------------------------------------------------------------------------------------
// The files of a biome. Paths are relative to each layer's root, which becomes the project's src.

function itemsFile(b, rng) {
	const lines = [];
	const element = b.element;
	lines.push(`import { abilityId, itemId } from "../../../types/ids";`);
	lines.push(`import { ItemDefinition } from "../../../types/items";`);
	lines.push(`import { Rarity } from "../../../types/rarity";`, "");
	lines.push(`export const ITEM_IDS = {`);
	for (const item of b.items) lines.push(`\t${item.key}: itemId(${str(item.id)}),`);
	lines.push(`} as const;`, "");
	lines.push(`export type ${pascal(b.id)}ItemKey = keyof typeof ITEM_IDS;`, "");
	const useHelper = rng.chance(0.5);
	if (useHelper) {
		lines.push(`const icon = (key: ${pascal(b.id)}ItemKey) => \`rbxassetid://\${${rng.int(1000, 9999)} + key.size()}\`;`, "");
	}
	lines.push(`export const ITEMS: ReadonlyArray<ItemDefinition> = [`);
	const rarityName = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];
	for (const item of b.items) {
		const common = [
			`id: ITEM_IDS.${item.key}`,
			`name: ${str(item.name)}`,
			`description: ${str(rng.pick([`Found only in ${b.display}.`, `Smells faintly of ${element.name}.`, `Traded for in ${b.display}.`, `Carried out of ${b.display} by the few who returned.`]))}`,
			`rarity: Rarity.${rarityName[item.rarity]}`,
			`icon: ${useHelper ? `icon(${str(item.key)})` : str("rbxassetid://0")}`,
		];
		if (item.kind === "weapon") {
			const damage = Math.round(rng.int(10, 24) * (1 + b.tier * 0.3));
			lines.push(
				`\t{`,
				...[
					...common,
					`kind: "weapon"`,
					`slot: "weapon"`,
					`weaponClass: ${str(item.weaponClass)}`,
					`damage: ${damage}`,
					`cooldown: ${rng.float(0.4, 1.3, 2)}`,
					`range: ${item.weaponClass === "bow" || item.weaponClass === "staff" ? rng.int(30, 60) : rng.int(5, 8)}`,
					`stats: { ${rng.pick(["attack", "critChance", "luck", "speed"])}: ${rng.int(1, 5)} }`,
					...(rng.chance(0.3) ? [`ability: abilityId(${str(rng.pick(["flame_arc", "ground_slam", "frost_nova", "dash"]))})`] : []),
					`sellPrice: ${damage * (item.rarity + 1) * 3}`,
					`maxStack: 1`,
					`tags: [${str(element.name)}, ${str(b.id)}]`,
				].map(l => `\t\t${l},`),
				`\t},`,
			);
		} else if (item.kind === "armor") {
			lines.push(
				`\t{`,
				...[
					...common,
					`kind: "armor"`,
					`slot: ${str(item.slot)}`,
					`stats: { defense: ${rng.int(1, 6) * b.tier}, ${rng.pick(["maxHealth", "speed", "luck"])}: ${rng.int(1, 12)} }`,
					...(rng.chance(0.4) ? [`setName: ${str(b.display)}`] : []),
					`sellPrice: ${rng.int(8, 30) * (item.rarity + 1)}`,
					`maxStack: 1`,
				].map(l => `\t\t${l},`),
				`\t},`,
			);
		} else if (item.kind === "consumable") {
			const effect = rng.pick([
				`{ type: "heal", amount: ${rng.int(20, 120)} }`,
				`{ type: "buff", stats: { attack: ${rng.int(2, 10)} }, duration: ${rng.int(10, 40)} }`,
				`{ type: "cleanse" }`,
			]);
			lines.push(
				`\t{`,
				...[...common, `kind: "consumable"`, `effect: ${effect}`, `cooldown: ${rng.int(4, 30)}`, `sellPrice: ${rng.int(1, 20)}`, `maxStack: ${rng.pick([5, 10, 20])}`].map(l => `\t\t${l},`),
				`\t},`,
			);
		} else {
			lines.push(`\t{`, ...[...common, `kind: "material"`, `sellPrice: ${rng.int(1, 12) * b.tier}`, `maxStack: 99`].map(l => `\t\t${l},`), `\t},`);
		}
	}
	lines.push(`];`, "");
	return lines.join("\n");
}

function enemiesFile(b, previous, rng) {
	const lines = [];
	lines.push(`import { enemyKindId } from "../../../types/ids";`);
	lines.push(`import { EnemyDefinition, LootEntry } from "../../../types/enemies";`);
	lines.push(`import { ITEM_IDS } from "./items";`);
	if (previous) lines.push(`import { ITEM_IDS as ${pascal(previous.id).toUpperCase()}_ITEMS } from "../${previous.id}/items";`);
	lines.push("");
	lines.push(`export const ENEMY_IDS = {`);
	for (const e of b.enemies) lines.push(`\t${e.key}: enemyKindId(${str(e.id)}),`);
	lines.push(`} as const;`, "");
	const lootFn = rng.chance(0.5);
	if (lootFn) {
		lines.push(`function drop(item: LootEntry["item"], chance: number, max = 1): LootEntry {`, `\treturn { item, chance, min: 1, max };`, `}`, "");
	}
	lines.push(`export const ENEMIES: ReadonlyArray<EnemyDefinition> = [`);
	for (const e of b.enemies) {
		const loot = [];
		const own = rng.shuffle(b.items).slice(0, rng.int(1, 2));
		for (const item of own) {
			const chance = rng.float(0.05, 0.5, 2);
			loot.push(lootFn ? `drop(ITEM_IDS.${item.key}, ${chance}${item.kind === "material" ? `, ${rng.int(2, 4)}` : ""})` : `{ item: ITEM_IDS.${item.key}, chance: ${chance}, min: 1, max: ${item.kind === "material" ? rng.int(2, 4) : 1} }`);
		}
		if (previous && rng.chance(0.5)) {
			const item = rng.pick(previous.items);
			loot.push(`{ item: ${pascal(previous.id).toUpperCase()}_ITEMS.${item.key}, chance: ${rng.float(0.02, 0.2, 2)}, min: 1, max: 1 }`);
		}
		lines.push(
			`\t{`,
			...[
				`id: ENEMY_IDS.${e.key}`,
				`name: ${str(e.name)}`,
				`behaviour: ${str(e.behaviour)}`,
				`health: ${e.health}`,
				`damage: ${e.damage}`,
				`speed: ${e.speed}`,
				`attackRange: ${e.behaviour === "ranged" ? e.attackRange * 6 : e.attackRange}`,
				`attackCooldown: ${e.attackCooldown}`,
				`experience: ${e.experience}`,
				`coins: [${e.coins[0]}, ${e.coins[1]}]`,
				`loot: [${loot.join(", ")}]`,
				...(rng.chance(0.5) ? [`resistances: { ${b.element.effect}: ${rng.float(0.25, 1, 2)} }`] : []),
				`modelName: ${str(pascal(e.key))}`,
			].map(l => `\t\t${l},`),
			`\t},`,
		);
	}
	lines.push(`];`, "");
	return lines.join("\n");
}

function questsFile(b, previous, rng) {
	const lines = [];
	lines.push(`import { questId } from "../../../types/ids";`);
	lines.push(`import { ObjectiveSpec, QuestDefinition } from "../../../types/quests";`);
	lines.push(`import { ENEMY_IDS } from "./enemies";`);
	lines.push(`import { ITEM_IDS } from "./items";`);
	if (previous) lines.push(`import { QUEST_IDS as PREVIOUS_QUESTS } from "../${previous.id}/quests";`);
	lines.push("");
	const quests = [];
	for (let q = 0; q < b.questCount; q++) quests.push({ key: `${snake(rng.pick(QUEST_VERBS))}_${q + 1}`, verb: rng.pick(QUEST_VERBS) });
	lines.push(`export const QUEST_IDS = {`);
	for (const q of quests) lines.push(`\t${q.key}: questId(${str(`${b.id}_${q.key}`)}),`);
	lines.push(`} as const;`, "");
	if (rng.chance(0.5)) {
		lines.push(`const defeat = (enemy: (typeof ENEMY_IDS)[keyof typeof ENEMY_IDS], count: number): ObjectiveSpec => ({ type: "defeat", enemy, count });`, "");
	} else {
		lines.push(`function defeat(enemy: (typeof ENEMY_IDS)[keyof typeof ENEMY_IDS], count: number): ObjectiveSpec {`, `\treturn { type: "defeat", enemy, count };`, `}`, "");
	}
	lines.push(`export const QUESTS: ReadonlyArray<QuestDefinition> = [`);
	quests.forEach((q, i) => {
		const enemy = rng.pick(b.enemies);
		const item = rng.pick(b.items);
		const objectives = [`defeat(ENEMY_IDS.${enemy.key}, ${rng.int(3, 25)})`];
		if (rng.chance(0.5)) objectives.push(`{ type: "collect", item: ITEM_IDS.${item.key}, count: ${rng.int(1, 8)} }`);
		if (rng.chance(0.3)) objectives.push(`{ type: "survive", waves: ${rng.int(2, 8)} }`);
		const requires = i > 0 ? `[QUEST_IDS.${quests[i - 1].key}]` : previous ? `[PREVIOUS_QUESTS.${Object.keys(previous.questKeys ?? {})[0] ?? "x"}]` : undefined;
		lines.push(
			`\t{`,
			...[
				`id: QUEST_IDS.${q.key}`,
				`title: ${str(`${q.verb} the ${b.display}${i > 0 ? ` ${["II", "III", "IV"][i - 1]}` : ""}`)}`,
				`summary: ${str(`${q.verb} what lives in ${b.display}.`)}`,
				`cadence: ${str(rng.chance(0.85) ? "story" : "weekly")}`,
				`objectives: [${objectives.join(", ")}]`,
				`reward: { coins: ${rng.int(20, 200) * b.tier}, experience: ${rng.int(20, 150) * b.tier}${rng.chance(0.4) ? `, items: [{ item: ITEM_IDS.${rng.pick(b.items).key}, amount: 1 }]` : ""} }`,
				...(requires ? [`requires: ${requires}`] : []),
				`minLevel: ${Math.max(1, b.tier * 3 - 2 + i)}`,
			].map(l => `\t\t${l},`),
			`\t},`,
		);
	});
	lines.push(`];`, "");
	b.questKeys = Object.fromEntries(quests.map(q => [q.key, true]));
	return lines.join("\n");
}

function offersFile(b, rng) {
	const sellable = b.items.filter(i => i.kind !== "material");
	const lines = [`import { offerId } from "../../../types/ids";`, `import { ShopOffer } from "../../../types/shop";`, `import { ITEM_IDS } from "./items";`, ""];
	lines.push(`export const OFFERS: ReadonlyArray<ShopOffer> = [`);
	for (const item of sellable) {
		const gems = item.rarity >= 3 && rng.chance(0.5);
		lines.push(
			`\t{ id: offerId(${str(`${b.id}_${item.key}`)}), item: ITEM_IDS.${item.key}, amount: ${item.kind === "consumable" ? rng.int(1, 5) : 1}, price: { currency: ${str(gems ? "gems" : "coins")}, amount: ${gems ? rng.int(5, 60) : rng.int(20, 400) * b.tier} }${rng.chance(0.6) ? `, limit: ${rng.int(1, 3)}` : ""}${rng.chance(0.4) ? `, minLevel: ${b.tier * 2}` : ""}${rng.chance(0.15) ? ", featured: true" : ""} },`,
		);
	}
	lines.push(`];`, "");
	return lines.join("\n");
}

function arenaFile(b, rng) {
	const lines = [`import { arenaId } from "../../../types/ids";`, `import { ArenaDefinition, WaveDefinition, WaveEntry } from "../../../types/rounds";`, `import { ENEMY_IDS } from "./enemies";`, ""];
	const waves = rng.int(5, 12);
	const regular = b.enemies.filter(e => e.behaviour !== "boss");
	const boss = b.enemies.find(e => e.behaviour === "boss");
	lines.push(`const WAVES = ${waves};`, "");
	lines.push(`function wave(index: number): WaveDefinition {`, `\tconst entries = new Array<WaveEntry>();`);
	regular.forEach((e, i) => {
		const from = i === 0 ? 1 : rng.int(1, Math.max(1, waves - 2));
		lines.push(`\tif (index >= ${from}) entries.push({ enemy: ENEMY_IDS.${e.key}, count: ${rng.int(2, 5)} + index * ${rng.int(1, 3)}, interval: ${rng.float(0.3, 2.5, 1)}${i > 0 ? `, delay: ${rng.int(2, 10)}` : ""} });`);
	});
	if (boss) lines.push(`\tconst isBossWave = index === WAVES;`, `\tif (isBossWave) entries.push({ enemy: ENEMY_IDS.${boss.key}, count: 1, interval: 0, delay: 5 });`);
	lines.push(`\treturn { entries, bonusCoins: ${rng.int(5, 30) * b.tier} * index${boss ? ", isBossWave" : ""} };`, `}`, "");
	lines.push(
		`const waves = new Array<WaveDefinition>();`,
		`for (let index = 1; index <= WAVES; index++) waves.push(wave(index));`,
		"",
		`export const ARENA: ArenaDefinition = {`,
		`\tid: arenaId(${str(b.id)}),`,
		`\tname: ${str(b.display)},`,
		`\tminLevel: ${Math.max(1, b.tier * 3 - 2)},`,
		`\tlighting: { ambient: ${color(b.element.color.map(c => Math.round(c * 0.4)))}, fogEnd: ${rng.int(120, 500)} },`,
		`\twaves,`,
		`};`,
		"",
	);
	return lines.join("\n");
}

function loreFile(b, rng) {
	const lines = [`import { ENEMY_IDS } from "./enemies";`, ""];
	const sentences = [
		`Few maps mark ${b.display}, and fewer agree on where it ends.`,
		`The ${b.element.name} here gets into everything: boots, bread, sleep.`,
		`Travellers leave a lantern at the edge of ${b.display} and hope it is still lit when they return.`,
		`${b.display} was quiet once. Nobody living remembers when.`,
		`The wardens of ${b.display} keep a ledger of the missing. It is long.`,
	];
	lines.push(`export const REGION_TEXT = ${str(rng.shuffle(sentences).slice(0, 2).join(" "))};`, "");
	lines.push(`export const CREATURE_TEXT: { readonly [K in keyof typeof ENEMY_IDS]: string } = {`);
	for (const e of b.enemies) {
		lines.push(`\t${e.key}: ${str(rng.pick([`The ${e.name.toLowerCase()} hunts in ${b.display} at dusk.`, `Seen alone, a ${e.name.toLowerCase()} is a warning; seen in a group, a verdict.`, `Its ${b.element.name}-touched hide turns most blades.`, `Hunters say the ${e.name.toLowerCase()} remembers faces.`]))},`);
	}
	lines.push(`};`, "");
	return lines.join("\n");
}

function biomeIndex(b) {
	return [
		`import { ARENA } from "./arena";`,
		`import { ENEMIES, ENEMY_IDS } from "./enemies";`,
		`import { ITEMS, ITEM_IDS } from "./items";`,
		`import { OFFERS } from "./offers";`,
		`import { QUESTS, QUEST_IDS } from "./quests";`,
		`import { BiomeDescriptor } from "../../types";`,
		"",
		`export const BIOME: BiomeDescriptor = {`,
		`\tid: ${str(b.id)},`,
		`\tname: ${str(b.display)},`,
		`\ttier: ${b.tier},`,
		`\telement: ${str(b.element.name)},`,
		`\tcolor: ${color(b.element.color)},`,
		`\titems: ITEMS,`,
		`\tenemies: ENEMIES,`,
		`\tquests: QUESTS,`,
		`\toffers: OFFERS,`,
		`\tarena: ARENA,`,
		`};`,
		"",
		`export { ENEMY_IDS, ITEM_IDS, QUEST_IDS };`,
		"",
	].join("\n");
}

function brainFile(b, e, rng) {
	const base = BRAIN_CLASS[e.behaviour];
	const cls = `${pascal(e.id)}Brain`;
	const imports = [`import { ${base} } from "../../../enemies/behaviours/${e.behaviour}";`, `import { BrainContext, EnemyIntent } from "../../../enemies/brain";`];
	let body;
	switch (e.trait) {
		case "berserk": {
			const at = rng.float(0.25, 0.5, 2);
			const factor = rng.float(1.2, 1.8, 2);
			body = [
				`/** ${e.name}: once badly hurt it stops holding back. */`,
				`export class ${cls} extends ${base} {`,
				`\tprivate enraged = false;`,
				"",
				`\tprotected override decide(context: BrainContext): ReadonlyArray<EnemyIntent> {`,
				`\t\tif (!this.enraged && this.record.healthFraction() < ${at}) {`,
				`\t\t\tthis.enraged = true;`,
				`\t\t\tthis.sight *= 1.5;`,
				`\t\t}`,
				`\t\tconst intents = super.decide(context);`,
				`\t\tif (!this.enraged) return intents;`,
				`\t\treturn intents.map((intent) => (intent.type === "attack" ? { ...intent, damage: intent.damage * ${factor} } : intent));`,
				`\t}`,
				`}`,
			];
			break;
		}
		case "skirmisher":
			imports.push(`import { stepAway } from "../../../enemies/targeting";`);
			body = [
				`/** ${e.name}: strikes, then backs off before anyone can answer. */`,
				`export class ${cls} extends ${base} {`,
				`\tprivate retreatUntil = 0;`,
				"",
				`\tprotected override decide(context: BrainContext): ReadonlyArray<EnemyIntent> {`,
				`\t\tconst target = this.pickTarget(context);`,
				`\t\tif (target && context.now < this.retreatUntil) {`,
				`\t\t\treturn [{ type: "move", to: stepAway(this.record.position, target.position, this.record.speed() * context.dt * ${rng.float(1, 1.6, 1)}) }];`,
				`\t\t}`,
				`\t\tconst intents = super.decide(context);`,
				`\t\tif (intents.some((intent) => intent.type === "attack")) this.retreatUntil = context.now + ${rng.float(0.6, 2, 1)};`,
				`\t\treturn intents;`,
				`\t}`,
				`}`,
			];
			break;
		case "caller": {
			const ally = rng.pick(b.enemies.filter(o => o !== e && o.behaviour !== "boss")) ?? e;
			imports.push(`import { ENEMY_IDS } from "../../../../shared/content/biomes/${b.id}/enemies";`);
			body = [
				`/** ${e.name}: calls for help when the fight turns. */`,
				`export class ${cls} extends ${base} {`,
				`\tprivate lastCall = -math.huge;`,
				"",
				`\tprotected override decide(context: BrainContext): ReadonlyArray<EnemyIntent> {`,
				`\t\tconst intents = [...super.decide(context)];`,
				`\t\tconst pressed = this.record.healthFraction() < ${rng.float(0.5, 0.8, 2)} && context.allies < ${rng.int(8, 20)};`,
				`\t\tif (pressed && context.now - this.lastCall > ${rng.int(6, 15)}) {`,
				`\t\t\tthis.lastCall = context.now;`,
				`\t\t\tintents.push({ type: "summon", kind: ENEMY_IDS.${ally.key}, count: ${rng.int(1, 3)} });`,
				`\t\t}`,
				`\t\treturn intents;`,
				`\t}`,
				`}`,
			];
			break;
		}
		case "warden":
			body = [
				`/** ${e.name}: its blows land on everyone near the one it aims at. */`,
				`export class ${cls} extends ${base} {`,
				`\tprotected override decide(context: BrainContext): ReadonlyArray<EnemyIntent> {`,
				`\t\treturn super.decide(context).map((intent) =>`,
				`\t\t\tintent.type === "attack" ? { ...intent, kind: ${str(b.element.kind)}, area: ${rng.int(4, 10)} } : intent,`,
				`\t\t);`,
				`\t}`,
				`}`,
			];
			break;
		case "stalker":
			imports.push(`import { TargetInfo } from "../../../enemies/targeting";`);
			body = [
				`/** ${e.name}: goes for whoever is weakest, not whoever is closest. */`,
				`export class ${cls} extends ${base} {`,
				`\tprotected override pickTarget(context: BrainContext): TargetInfo | undefined {`,
				`\t\tlet weakest: TargetInfo | undefined;`,
				`\t\tfor (const target of context.targets) {`,
				`\t\t\tif (target.position.sub(this.record.position).Magnitude > this.sight) continue;`,
				`\t\t\tif (weakest === undefined || target.health < weakest.health) weakest = target;`,
				`\t\t}`,
				`\t\tthis.record.target = weakest?.player;`,
				`\t\treturn weakest ?? super.pickTarget(context);`,
				`\t}`,
				`}`,
			];
			break;
		default:
			body = [`/** ${e.name}: nothing unusual, which is what makes it dangerous. */`, `export class ${cls} extends ${base} {`, `\tprotected override sight = ${rng.int(60, 160)};`, `}`];
	}
	return [...imports, "", ...body, ""].join("\n");
}

function serviceFile(b, rng) {
	const cls = `${pascal(b.id)}Service`;
	const ids = `import { ENEMY_IDS } from "../../../shared/content/biomes/${b.id}/enemies";`;
	if (b.serviceKind === "weather") {
		return {
			cls,
			deps: ["notifications"],
			text: [
				`import { OnStart, Service } from "@flamework/core";`,
				`import { NotificationService } from "../notification-service";`,
				`import { WeatherCycle, WeatherState } from "../../content/kit/weather-cycle";`,
				"",
				`type ${pascal(b.id)}Weather = ${["clear", "gusts", rng.pick(["fog", "embers", "sleet", "spores"]), "storm"].map(str).join(" | ")};`,
				"",
				`class ${pascal(b.id)}Cycle extends WeatherCycle<${pascal(b.id)}Weather> {`,
				`\tprotected states(): ReadonlyArray<WeatherState<${pascal(b.id)}Weather>> {`,
				`\t\treturn [`,
				`\t\t\t{ name: "clear", weight: ${rng.int(4, 8)}, duration: ${rng.int(60, 180)} },`,
				`\t\t\t{ name: "gusts", weight: ${rng.int(2, 5)}, duration: ${rng.int(30, 90)} },`,
				`\t\t\t{ name: ${str(["fog", "embers", "sleet", "spores"][0])} as ${pascal(b.id)}Weather, weight: 0, duration: 0 },`,
				`\t\t\t{ name: "storm", weight: ${rng.int(1, 2)}, duration: ${rng.int(20, 60)} },`,
				`\t\t];`,
				`\t}`,
				`}`,
				"",
				`/** The weather of ${b.display}, and the warnings that come with it. */`,
				`@Service()`,
				`export class ${cls} implements OnStart {`,
				`\tprivate readonly cycle = new ${pascal(b.id)}Cycle(${rng.int(1, 99999)});`,
				"",
				`\tconstructor(private readonly notifications: NotificationService) {}`,
				"",
				`\tonStart() {`,
				`\t\tthis.cycle.changed.Connect((weather) => {`,
				`\t\t\tif (weather === "storm") this.notifications.notifyAll("warning", ${str(`A storm over ${b.display}`)}, "Find cover.");`,
				`\t\t});`,
				`\t\ttask.spawn(() => {`,
				`\t\t\twhile (this.cycle.running()) task.wait(this.cycle.advance());`,
				`\t\t});`,
				`\t}`,
				"",
				`\tcurrent(): ${pascal(b.id)}Weather {`,
				`\t\treturn this.cycle.current();`,
				`\t}`,
				`}`,
				"",
			].join("\n"),
		};
	}
	if (b.serviceKind === "bounty") {
		const target = rng.pick(b.enemies);
		return {
			cls,
			deps: ["combat", "progression", "notifications"],
			text: [
				`import { OnStart, Service } from "@flamework/core";`,
				`import { CombatService } from "../combat-service";`,
				`import { ProgressionService } from "../progression-service";`,
				`import { NotificationService } from "../notification-service";`,
				ids,
				"",
				`const BOUNTY = ${rng.int(2, 12)};`,
				`const STREAK = ${rng.int(5, 15)};`,
				"",
				`/** Pays a bounty for each ${target.name.toLowerCase()}, and more for a streak of them. */`,
				`@Service()`,
				`export class ${cls} implements OnStart {`,
				`\tprivate readonly streaks = new Map<Player, number>();`,
				"",
				`\tconstructor(`,
				`\t\tprivate readonly combat: CombatService,`,
				`\t\tprivate readonly progression: ProgressionService,`,
				`\t\tprivate readonly notifications: NotificationService,`,
				`\t) {}`,
				"",
				`\tonStart() {`,
				`\t\tthis.combat.enemyKilled.Connect((player, kind) => {`,
				`\t\t\tif (kind !== ENEMY_IDS.${target.key}) {`,
				`\t\t\t\tthis.streaks.delete(player);`,
				`\t\t\t\treturn;`,
				`\t\t\t}`,
				`\t\t\tconst streak = (this.streaks.get(player) ?? 0) + 1;`,
				`\t\t\tthis.streaks.set(player, streak);`,
				`\t\t\tthis.progression.addCoins(player, BOUNTY, ${str(`${b.id} bounty`)});`,
				`\t\t\tif (streak % STREAK === 0) {`,
				`\t\t\t\tthis.progression.addCoins(player, BOUNTY * STREAK, ${str(`${b.id} streak`)});`,
				`\t\t\t\tthis.notifications.notify(player, "reward", ${str(`${target.name} streak`)}, \`\${streak} in a row\`);`,
				`\t\t\t}`,
				`\t\t});`,
				`\t}`,
				`}`,
				"",
			].join("\n"),
		};
	}
	return {
		cls,
		deps: ["shop", "notifications"],
		text: [
			`import { OnStart, Service } from "@flamework/core";`,
			`import { ShopService } from "../shop-service";`,
			`import { NotificationService } from "../notification-service";`,
			`import { OFFERS } from "../../../shared/content/biomes/${b.id}/offers";`,
			"",
			`/** A merchant from ${b.display} who turns up when the rotation changes. */`,
			`@Service()`,
			`export class ${cls} implements OnStart {`,
			`\tprivate visits = 0;`,
			"",
			`\tconstructor(`,
			`\t\tprivate readonly shop: ShopService,`,
			`\t\tprivate readonly notifications: NotificationService,`,
			`\t) {}`,
			"",
			`\tonStart() {`,
			`\t\ttask.spawn(() => {`,
			`\t\t\twhile (true) {`,
			`\t\t\t\tconst rotation = this.shop.currentRotation();`,
			`\t\t\t\tif (rotation.index % ${rng.int(2, 6)} === ${rng.int(0, 1)} && !OFFERS.isEmpty()) {`,
			`\t\t\t\t\tthis.visits++;`,
			`\t\t\t\t\tthis.notifications.notifyAll("info", ${str(`A merchant from ${b.display}`)}, \`\${OFFERS.size()} wares, visit \${this.visits}\`);`,
			`\t\t\t\t}`,
			`\t\t\t\ttask.wait(math.max(60, rotation.endsAt - os.time()));`,
			`\t\t\t}`,
			`\t\t});`,
			`\t}`,
			`}`,
			"",
		].join("\n"),
	};
}

function controllerFile(b, rng) {
	const cls = `${pascal(b.id)}Controller`;
	return {
		cls,
		text: [
			`import { Controller, OnStart } from "@flamework/core";`,
			`import { Lighting } from "@rbxts/services";`,
			`import { subscribe } from "@rbxts/charm";`,
			`import { phase } from "../../store/round";`,
			`import { BIOME } from "../../../shared/content/biomes/${b.id}";`,
			"",
			`/** Tints the light while a round is fought in ${b.display}. */`,
			`@Controller()`,
			`export class ${cls} implements OnStart {`,
			`\tprivate readonly tint = BIOME.color.Lerp(new Color3(1, 1, 1), ${rng.float(0.5, 0.85, 2)});`,
			`\tprivate active = false;`,
			"",
			`\tonStart() {`,
			`\t\tsubscribe(phase, (current) => {`,
			`\t\t\tconst fighting = current.name === "wave" || current.name === "breather";`,
			`\t\t\tif (fighting === this.active) return;`,
			`\t\t\tthis.active = fighting;`,
			`\t\t\tLighting.OutdoorAmbient = fighting ? this.tint : new Color3(0.5, 0.5, 0.5);`,
			`\t\t});`,
			`\t}`,
			`}`,
			"",
		].join("\n"),
	};
}

function shrineFiles(b, rng) {
	const cls = `${pascal(b.id)}Shrine`;
	const tag = cls;
	const charges = rng.int(1, 5);
	const reward = rng.int(10, 80) * b.tier;
	const flamework = [
		`import { BaseComponent, Component } from "@flamework/components";`,
		`import { Dependency, OnStart } from "@flamework/core";`,
		`import { Players } from "@rbxts/services";`,
		`import { ProgressionService } from "../../services/progression-service";`,
		`import { NotificationService } from "../../services/notification-service";`,
		"",
		`interface Attributes {`,
		`\tCharges: number;`,
		`\tReward: number;`,
		`}`,
		"",
		`/** A shrine of ${b.display}: touching it pays out until its charges run dry. */`,
		`@Component({ tag: ${str(tag)}, defaults: { Charges: ${charges}, Reward: ${reward} } })`,
		`export class ${cls} extends BaseComponent<Attributes, BasePart> implements OnStart {`,
		`\tprivate readonly progression = Dependency<ProgressionService>();`,
		`\tprivate readonly notifications = Dependency<NotificationService>();`,
		`\tprivate readonly visited = new Set<Player>();`,
		"",
		`\tonStart() {`,
		`\t\tthis.instance.Touched.Connect((hit) => {`,
		`\t\t\tconst player = Players.GetPlayerFromCharacter(hit.Parent);`,
		`\t\t\tif (player === undefined || this.visited.has(player) || this.attributes.Charges <= 0) return;`,
		`\t\t\tthis.visited.add(player);`,
		`\t\t\tthis.attributes.Charges -= 1;`,
		`\t\t\tthis.progression.addCoins(player, this.attributes.Reward, ${str(`${b.id} shrine`)});`,
		`\t\t\tthis.notifications.notify(player, "reward", ${str(`The ${b.display} shrine answers`)});`,
		`\t\t});`,
		`\t}`,
		`}`,
		"",
	].join("\n");
	const plain = [
		`import { Players } from "@rbxts/services";`,
		`import { TagComponent } from "../../../shared/components";`,
		`import { notifications, progression } from "../../services";`,
		"",
		`interface Attributes {`,
		`\tCharges: number;`,
		`\tReward: number;`,
		`}`,
		"",
		`export const ${camel(b.id)}ShrineTag = ${str(tag)};`,
		"",
		`/** A shrine of ${b.display}: touching it pays out until its charges run dry. */`,
		`export class ${cls} extends TagComponent<Attributes, BasePart> {`,
		`\tprivate readonly visited = new Set<Player>();`,
		"",
		`\tconstructor(instance: Instance) {`,
		`\t\tsuper(instance as BasePart);`,
		`\t}`,
		"",
		`\tonStart() {`,
		`\t\tif (this.attributes.Charges === undefined) this.setAttribute("Charges", ${charges});`,
		`\t\tif (this.attributes.Reward === undefined) this.setAttribute("Reward", ${reward});`,
		`\t\tthis.janitor.Add(`,
		`\t\t\tthis.instance.Touched.Connect((hit) => {`,
		`\t\t\t\tconst player = Players.GetPlayerFromCharacter(hit.Parent);`,
		`\t\t\t\tif (player === undefined || this.visited.has(player) || this.attributes.Charges <= 0) return;`,
		`\t\t\t\tthis.visited.add(player);`,
		`\t\t\t\tthis.setAttribute("Charges", this.attributes.Charges - 1);`,
		`\t\t\t\tprogression.addCoins(player, this.attributes.Reward, ${str(`${b.id} shrine`)});`,
		`\t\t\t\tnotifications.notify(player, "reward", ${str(`The ${b.display} shrine answers`)});`,
		`\t\t\t}),`,
		`\t\t);`,
		`\t}`,
		`}`,
		"",
	].join("\n");
	return { cls, flamework, plain };
}

function cardFile(b, e, rng) {
	const cls = `${pascal(e.id)}Card`;
	const style = b.cardStyle;
	const lines = [
		`import React from "@rbxts/react";`,
		`import { EntryCard } from "../../packages/library/entry-card";`,
		`import { StatRow } from "../../packages/library/stat-row";`,
		`import { CREATURE_TEXT } from "../../../../../shared/content/biomes/${b.id}/lore";`,
		`import { ENEMIES, ENEMY_IDS } from "../../../../../shared/content/biomes/${b.id}/enemies";`,
		"",
		`const DEFINITION = ENEMIES.find((enemy) => enemy.id === ENEMY_IDS.${e.key})!;`,
		"",
		`export function ${cls}() {`,
	];
	if (style === "compact") {
		lines.push(
			`\treturn (`,
			`\t\t<EntryCard title={DEFINITION.name} subtitle={${str(`${b.display}, ${e.behaviour}`)}}>`,
			`\t\t\t<StatRow label="Health" value={DEFINITION.health} order={1} />`,
			`\t\t\t<StatRow label="Damage" value={DEFINITION.damage} order={2} />`,
			`\t\t</EntryCard>`,
			`\t);`,
		);
	} else if (style === "detailed") {
		lines.push(
			`\tconst rows: ReadonlyArray<[string, number]> = [`,
			`\t\t["Health", DEFINITION.health],`,
			`\t\t["Damage", DEFINITION.damage],`,
			`\t\t["Speed", DEFINITION.speed],`,
			`\t\t["Experience", DEFINITION.experience],`,
			`\t];`,
			`\treturn (`,
			`\t\t<EntryCard title={DEFINITION.name} subtitle={CREATURE_TEXT.${e.key}}>`,
			`\t\t\t{rows.map(([label, value], index) => (`,
			`\t\t\t\t<StatRow key={label} label={label} value={value} order={index + 1} />`,
			`\t\t\t))}`,
			`\t\t\t<StatRow label="Drops" value={DEFINITION.loot.size()} order={9} />`,
			`\t\t</EntryCard>`,
			`\t);`,
		);
	} else {
		lines.push(
			`\tconst [low, high] = DEFINITION.coins;`,
			`\treturn (`,
			`\t\t<EntryCard title={DEFINITION.name.upper()} subtitle={CREATURE_TEXT.${e.key}} accent>`,
			`\t\t\t<StatRow label="Coins" value={\`\${low}-\${high}\`} order={1} />`,
			`\t\t\t<StatRow label="Behaviour" value={${str(e.behaviour)}} order={2} />`,
			`\t\t</EntryCard>`,
			`\t);`,
		);
	}
	lines.push(`}`, "");
	return { cls, text: lines.join("\n") };
}

function regionPage(b, cards) {
	return [
		`import React from "@rbxts/react";`,
		`import { Text } from "../../../components/text";`,
		`import { THEME } from "../../../theme";`,
		`import { BIOME } from "../../../../../shared/content/biomes/${b.id}";`,
		`import { REGION_TEXT } from "../../../../../shared/content/biomes/${b.id}/lore";`,
		...cards.map(c => `import { ${c.cls} } from "./${kebab(c.file)}";`),
		"",
		`export function ${pascal(b.id)}RegionPage() {`,
		`\treturn (`,
		`\t\t<scrollingframe BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)} AutomaticCanvasSize={Enum.AutomaticSize.Y} CanvasSize={new UDim2()}>`,
		`\t\t\t<uilistlayout Padding={new UDim(0, 8)} SortOrder={Enum.SortOrder.LayoutOrder} />`,
		`\t\t\t<Text text={BIOME.name} size="title" bold color={BIOME.color} order={0} />`,
		`\t\t\t<Text text={\`Tier \${BIOME.tier}, \${BIOME.element}\`} color={THEME.textMuted} order={1} />`,
		`\t\t\t<Text text={REGION_TEXT} wrap width={new UDim(1, 0)} order={2} />`,
		...cards.map((c, i) => `\t\t\t<frame BackgroundTransparency={1} AutomaticSize={Enum.AutomaticSize.Y} Size={new UDim2(1, 0, 0, 0)} LayoutOrder={${i + 3}}>\n\t\t\t\t<${c.cls} />\n\t\t\t</frame>`),
		`\t\t</scrollingframe>`,
		`\t);`,
		`}`,
		"",
	].join("\n");
}

function armoryPage(b) {
	return [
		`import React, { useState } from "@rbxts/react";`,
		`import { Text } from "../../../components/text";`,
		`import { Button } from "../../../components/button";`,
		`import { RarityBadge } from "../../packages/library/rarity-badge";`,
		`import { ITEMS } from "../../../../../shared/content/biomes/${b.id}/items";`,
		`import { ItemKind } from "../../../../../shared/types/items";`,
		"",
		`const KINDS: ReadonlyArray<ItemKind | "all"> = ["all", "weapon", "armor", "consumable", "material"];`,
		"",
		`export function ${pascal(b.id)}ArmoryPage() {`,
		`\tconst [kind, setKind] = useState<ItemKind | "all">("all");`,
		`\tconst shown = ITEMS.filter((item) => kind === "all" || item.kind === kind);`,
		`\treturn (`,
		`\t\t<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>`,
		`\t\t\t<uilistlayout Padding={new UDim(0, 6)} SortOrder={Enum.SortOrder.LayoutOrder} />`,
		`\t\t\t<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 30)} LayoutOrder={0}>`,
		`\t\t\t\t<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 4)} />`,
		`\t\t\t\t{KINDS.map((k) => (`,
		`\t\t\t\t\t<Button key={k} text={k} size={UDim2.fromOffset(90, 28)} variant={k === kind ? "primary" : "ghost"} onClick={() => setKind(k)} />`,
		`\t\t\t\t))}`,
		`\t\t\t</frame>`,
		`\t\t\t{shown.map((item, index) => (`,
		`\t\t\t\t<frame key={item.id} BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 28)} LayoutOrder={index + 1}>`,
		`\t\t\t\t\t<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 8)} />`,
		`\t\t\t\t\t<RarityBadge rarity={item.rarity} />`,
		`\t\t\t\t\t<Text text={item.name} />`,
		`\t\t\t\t</frame>`,
		`\t\t\t))}`,
		`\t\t\t{shown.isEmpty() && <Text text="Nothing of that kind here." order={99} />}`,
		`\t\t</frame>`,
		`\t);`,
		`}`,
		"",
	].join("\n");
}

// ---------------------------------------------------------------------------------------------
// Files that every generated game has once: the kit the biomes build on, and the indexes.

function kitFiles(out) {
	out.write(
		"src",
		"shared/content/types.ts",
		`
import { ItemDefinition } from "../types/items";
import { EnemyDefinition } from "../types/enemies";
import { QuestDefinition } from "../types/quests";
import { ShopOffer } from "../types/shop";
import { ArenaDefinition } from "../types/rounds";

export type Element = "fire" | "frost" | "poison" | "stone" | "shadow";

/** Everything a biome adds to the world. */
export interface BiomeDescriptor {
	readonly id: string;
	readonly name: string;
	readonly tier: number;
	readonly element: Element;
	readonly color: Color3;
	readonly items: ReadonlyArray<ItemDefinition>;
	readonly enemies: ReadonlyArray<EnemyDefinition>;
	readonly quests: ReadonlyArray<QuestDefinition>;
	readonly offers: ReadonlyArray<ShopOffer>;
	readonly arena: ArenaDefinition;
}
`,
	);
	out.write(
		"src",
		"server/content/kit/weather-cycle.ts",
		`
import Signal from "@rbxts/goodsignal";
import { Rng } from "../../../shared/util/random";
import { WeightedTable } from "../../../shared/util/weighted";

export interface WeatherState<W extends string> {
	readonly name: W;
	readonly weight: number;
	readonly duration: number;
}

/** Weather that moves from state to state at random, each lasting its own time. */
export abstract class WeatherCycle<W extends string> {
	readonly changed = new Signal<(weather: W, previous: W) => void>();
	private readonly rng: Rng;
	private readonly table: WeightedTable<WeatherState<W>>;
	private state: WeatherState<W>;
	private stopped = false;

	constructor(seed: number) {
		this.rng = new Rng(seed);
		const states = this.states().filter((s) => s.weight > 0);
		this.table = new WeightedTable(states.map((s) => ({ value: s, weight: s.weight })));
		this.state = states[0];
	}

	protected abstract states(): ReadonlyArray<WeatherState<W>>;

	current(): W {
		return this.state.name;
	}

	running() {
		return !this.stopped;
	}

	stop() {
		this.stopped = true;
	}

	/** Moves to the next state, and answers how long it lasts. */
	advance(): number {
		const previous = this.state;
		this.state = this.table.pick(this.rng) ?? previous;
		if (this.state.name !== previous.name) this.changed.Fire(this.state.name, previous.name);
		return this.state.duration;
	}
}
`,
	);
	out.write(
		"src",
		"client/ui/codex/kit/entry-card.tsx",
		`
import React from "@rbxts/react";
import { Corner, Padding } from "../../components/corner";
import { Text } from "../../components/text";
import { THEME } from "../../theme";

export interface EntryCardProps extends React.PropsWithChildren {
	title: string;
	subtitle?: string;
	accent?: boolean;
}

export function EntryCard(props: EntryCardProps) {
	return (
		<frame BackgroundColor3={props.accent ? THEME.surfaceRaised : THEME.surface} AutomaticSize={Enum.AutomaticSize.Y} Size={new UDim2(1, 0, 0, 0)}>
			<Corner />
			<Padding all={10} />
			<uilistlayout Padding={new UDim(0, 4)} SortOrder={Enum.SortOrder.LayoutOrder} />
			<Text text={props.title} bold color={props.accent ? THEME.accent : THEME.text} order={0} />
			{props.subtitle !== undefined && <Text text={props.subtitle} size="small" color={THEME.textMuted} wrap width={new UDim(1, 0)} order={1} />}
			{props.children}
		</frame>
	);
}
`,
	);
	out.write(
		"src",
		"client/ui/codex/kit/stat-row.tsx",
		`
import React from "@rbxts/react";
import { Text } from "../../components/text";
import { THEME } from "../../theme";
import { abbreviate } from "../../../../shared/util/format";

export function StatRow(props: { label: string; value: number | string; order?: number }) {
	const value = typeIs(props.value, "number") ? abbreviate(props.value) : props.value;
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 20)} LayoutOrder={props.order}>
			<Text text={props.label} size="small" color={THEME.textMuted} />
			<Text text={value} size="small" bold alignX={Enum.TextXAlignment.Right} anchor={new Vector2(1, 0)} position={UDim2.fromScale(1, 0)} />
		</frame>
	);
}
`,
	);
	out.write(
		"src",
		"client/ui/codex/kit/rarity-badge.tsx",
		`
import React from "@rbxts/react";
import { Corner } from "../../components/corner";
import { rarityStyle } from "../../../../shared/config/rarity";
import { Rarity } from "../../../../shared/types/rarity";

export function RarityBadge(props: { rarity: Rarity }) {
	const style = rarityStyle(props.rarity);
	return (
		<frame BackgroundColor3={style.color} Size={UDim2.fromOffset(12, 28)}>
			<Corner radius={new UDim(0, 4)} />
		</frame>
	);
}
`,
	);
}

// ---------------------------------------------------------------------------------------------

/**
 * Writes the generated part of the game of `size` into `out`, from `seed`. Answers what it made:
 * the biomes and their files per layer.
 */
/** The most imports a generated index takes before it is split into parts (Luau's limit is 200 locals). */
const IMPORTS_PER_MODULE = 120;

/** `list` cut, in order, into runs whose `cost` stays within IMPORTS_PER_MODULE; one run when it fits. */
function parts(list, cost) {
	const out = [[]];
	let used = 0;
	for (const item of list) {
		const c = cost(item);
		if (used + c > IMPORTS_PER_MODULE && out.at(-1).length > 0) {
			out.push([]);
			used = 0;
		}
		out.at(-1).push(item);
		used += c;
	}
	return out;
}

export function generate({ size, seed = 1, out }) {
	if (!(size in SIZES)) throw new Error(`Unknown size ${size}; sizes are ${Object.keys(SIZES).join(", ")}`);
	fs.rmSync(out, { recursive: true, force: true });
	fs.mkdirSync(out, { recursive: true });
	const core = countCoreFiles();
	const output = new Output(out);
	// A biome is 13 files per variant and two per creature; there are four creatures on average,
	// and the kit and indexes add ten.
	const perBiome = 20;
	const biomeCount = Math.max(0, Math.round((SIZES[size] - core - 10) / perBiome));
	if (biomeCount === 0) return { size, seed, coreFiles: core, biomes: 0, files: output.counts };

	const rng = new Rng(seed);
	const used = new Set();
	const biomes = [];
	for (let i = 0; i < biomeCount; i++) biomes.push(designBiome(rng, i, used));

	kitFiles(output);
	const services = [];
	const controllers = [];
	const shrines = [];
	const brains = [];
	const pages = [];
	biomes.forEach((b, i) => {
		const previous = i > 0 ? biomes[i - 1] : undefined;
		const r = new Rng(seed * 7919 + i * 104729);
		const base = `shared/content/biomes/${b.id}`;
		output.write("src", `${base}/items.ts`, itemsFile(b, r));
		output.write("src", `${base}/enemies.ts`, enemiesFile(b, previous, r));
		output.write("src", `${base}/quests.ts`, questsFile(b, previous, r));
		output.write("src", `${base}/offers.ts`, offersFile(b, r));
		output.write("src", `${base}/arena.ts`, arenaFile(b, r));
		output.write("src", `${base}/lore.ts`, loreFile(b, r));
		output.write("src", `${base}/index.ts`, biomeIndex(b));
		for (const e of b.enemies) {
			output.write("src", `server/content/biomes/${b.id}/${kebab(e.key)}-brain.ts`, brainFile(b, e, r));
			brains.push({ b, e });
		}
		const cards = b.enemies.map(e => ({ ...cardFile(b, e, r), file: `${kebab(e.key)}-card` }));
		for (const c of cards) output.write("src", `client/ui/codex/biomes/${b.id}/${c.file}.tsx`, c.text);
		output.write("src", `client/ui/codex/biomes/${b.id}/region-page.tsx`, regionPage(b, cards));
		output.write("src", `client/ui/codex/biomes/${b.id}/armory-page.tsx`, armoryPage(b));
		pages.push(b);
		const service = serviceFile(b, r);
		output.write("framework", `server/services/biomes/${kebab(b.id)}-service.ts`, service.text);
		services.push({ b, ...service });
		const controller = controllerFile(b, r);
		output.write("framework", `client/controllers/biomes/${kebab(b.id)}-controller.ts`, controller.text);
		controllers.push({ b, ...controller });
		const shrine = shrineFiles(b, r);
		output.write("flamework", `server/components/biomes/${kebab(b.id)}-shrine.ts`, shrine.flamework);
		output.write("plain", `server/components/biomes/${kebab(b.id)}-shrine.ts`, shrine.plain);
		shrines.push({ b, ...shrine });
	});

	// The indexes the core reads.
	output.write(
		"src",
		"shared/content/index.ts",
		[
			`// Gathers what the generator made. Generated from seed ${seed}.`,
			`import { ItemDefinition } from "../types/items";`,
			`import { EnemyDefinition } from "../types/enemies";`,
			`import { QuestDefinition } from "../types/quests";`,
			`import { ShopOffer } from "../types/shop";`,
			`import { ArenaDefinition } from "../types/rounds";`,
			`import { BiomeDescriptor } from "./types";`,
			...biomes.map(b => `import { BIOME as ${b.id.toUpperCase()} } from "./biomes/${b.id}";`),
			"",
			`export const BIOMES: ReadonlyArray<BiomeDescriptor> = [`,
			...biomes.map(b => `\t${b.id.toUpperCase()},`),
			`];`,
			"",
			`const gather = <T extends defined>(pick: (biome: BiomeDescriptor) => ReadonlyArray<T>): ReadonlyArray<T> => {`,
			`\tconst all = new Array<T>();`,
			`\tfor (const biome of BIOMES) for (const value of pick(biome)) all.push(value);`,
			`\treturn all;`,
			`};`,
			"",
			`export const CONTENT_ITEMS: ReadonlyArray<ItemDefinition> = gather((b) => b.items);`,
			`export const CONTENT_ENEMIES: ReadonlyArray<EnemyDefinition> = gather((b) => b.enemies);`,
			`export const CONTENT_QUESTS: ReadonlyArray<QuestDefinition> = gather((b) => b.quests);`,
			`export const CONTENT_OFFERS: ReadonlyArray<ShopOffer> = gather((b) => b.offers);`,
			`export const CONTENT_ARENAS: ReadonlyArray<ArenaDefinition> = BIOMES.map((b) => b.arena);`,
			"",
		].join("\n"),
	);
	// Luau allows 200 locals in a function, a module's body included, and each import is one: an
	// index that would import more is split into parts, as a studio would have to.
	const brainParts = parts(biomes, b => 1 + b.enemies.length);
	const brainPart = (list, name) => [
		`import { EnemyKindId } from "../../shared/types/ids";`,
		...(name ? [`import type { BrainFactory } from "./brains";`] : []),
		...list.map(b => `import { ENEMY_IDS as ${b.id.toUpperCase()} } from "../../shared/content/biomes/${b.id}/enemies";`),
		...list.flatMap(b => b.enemies.map(e => `import { ${pascal(e.id)}Brain } from "./biomes/${b.id}/${kebab(e.key)}-brain";`)),
	];
	const brainEntries = list => list.flatMap(b => b.enemies.map(e => `\t[${b.id.toUpperCase()}.${e.key}, (record) => new ${pascal(e.id)}Brain(record)],`));
	if (brainParts.length > 1) {
		brainParts.forEach((list, i) => {
			output.write(
				"src",
				`server/content/brains-${i + 1}.ts`,
				[
					`// Enemy brains, part ${i + 1} of ${brainParts.length}. Generated from seed ${seed}.`,
					...brainPart(list, true),
					"",
					`export const BRAINS: ReadonlyArray<[EnemyKindId, BrainFactory]> = [`,
					...brainEntries(list),
					`];`,
					"",
				].join("\n"),
			);
		});
	}
	const brainTypes = [`import type { EnemyBrain } from "../enemies/brain";`, `import type { EnemyRecord } from "../enemies/enemy-record";`];
	output.write(
		"src",
		"server/content/brains.ts",
		[
			`// Enemy kinds with a brain of their own. Generated from seed ${seed}.`,
			...(brainParts.length > 1
				? [`import { EnemyKindId } from "../../shared/types/ids";`, ...brainTypes, ...brainParts.map((_, i) => `import { BRAINS as PART_${i + 1} } from "./brains-${i + 1}";`)]
				: [brainPart(biomes, false)[0], ...brainTypes, ...brainPart(biomes, false).slice(1)]),
			"",
			`export type BrainFactory = (record: EnemyRecord) => EnemyBrain;`,
			"",
			...(brainParts.length > 1
				? [`export const CUSTOM_BRAINS: ReadonlyMap<EnemyKindId, BrainFactory> = new Map<EnemyKindId, BrainFactory>([${brainParts.map((_, i) => `...PART_${i + 1}`).join(", ")}]);`]
				: [`export const CUSTOM_BRAINS: ReadonlyMap<EnemyKindId, BrainFactory> = new Map<EnemyKindId, BrainFactory>([`, ...brainEntries(biomes), `]);`]),
			"",
		].join("\n"),
	);
	const pageParts = parts(pages, () => 2);
	const pageImports = list => list.flatMap(b => [`import { ${pascal(b.id)}RegionPage } from "./biomes/${b.id}/region-page";`, `import { ${pascal(b.id)}ArmoryPage } from "./biomes/${b.id}/armory-page";`]);
	const pageEntries = (list, from) =>
		list.flatMap((b, j) => [
			`\t{ id: ${str(`${b.id}_region`)}, title: ${str(b.display)}, category: "regions", order: ${from + j}, render: () => React.createElement(${pascal(b.id)}RegionPage) },`,
			`\t{ id: ${str(`${b.id}_armory`)}, title: ${str(`${b.display} armory`)}, category: "armory", order: ${from + j}, render: () => React.createElement(${pascal(b.id)}ArmoryPage) },`,
		]);
	if (pageParts.length > 1) {
		let from = 0;
		pageParts.forEach((list, i) => {
			output.write(
				"src",
				`client/ui/codex/pages-${i + 1}.ts`,
				[
					`// The pages of the codex, part ${i + 1} of ${pageParts.length}. Generated from seed ${seed}.`,
					`import React from "@rbxts/react";`,
					`import { CodexPage } from "./types";`,
					...pageImports(list),
					"",
					`export const PAGES: ReadonlyArray<CodexPage> = [`,
					...pageEntries(list, from),
					`];`,
					"",
				].join("\n"),
			);
			from += list.length;
		});
	}
	output.write(
		"src",
		"client/ui/codex/pages.ts",
		pageParts.length > 1
			? [
					`// The pages of the codex. Generated from seed ${seed}.`,
					`import { CodexPage } from "./types";`,
					...pageParts.map((_, i) => `import { PAGES as PART_${i + 1} } from "./pages-${i + 1}";`),
					"",
					`export const CODEX_PAGES: ReadonlyArray<CodexPage> = [${pageParts.map((_, i) => `...PART_${i + 1}`).join(", ")}];`,
					"",
				].join("\n")
			: [
					`// The pages of the codex. Generated from seed ${seed}.`,
					`import React from "@rbxts/react";`,
					`import { CodexPage } from "./types";`,
					...pageImports(pages),
					"",
					`export const CODEX_PAGES: ReadonlyArray<CodexPage> = [`,
					...pageEntries(pages, 0),
					`];`,
					"",
				].join("\n"),
	);
	output.write(
		"plain",
		"server/services/generated.ts",
		[
			`// Services the generator made, wired by hand as the plain variant does. Generated from seed ${seed}.`,
			`import type { Core } from "./core";`,
			...services.map(s => `import { ${s.cls} } from "./biomes/${kebab(s.b.id)}-service";`),
			"",
			`export function createGeneratedServices(core: Core): ReadonlyArray<object> {`,
			`\treturn [`,
			...services.map(s => `\t\tnew ${s.cls}(${s.deps.map(d => `core.${d}`).join(", ")}),`),
			`\t];`,
			`}`,
			"",
		].join("\n"),
	);
	output.write(
		"plain",
		"client/controllers/generated.ts",
		[
			`// Controllers the generator made. Generated from seed ${seed}.`,
			...controllers.map(c => `import { ${c.cls} } from "./biomes/${kebab(c.b.id)}-controller";`),
			"",
			`export function createGeneratedControllers(): ReadonlyArray<object> {`,
			`\treturn [`,
			...controllers.map(c => `\t\tnew ${c.cls}(),`),
			`\t];`,
			`}`,
			"",
		].join("\n"),
	);
	const shrineParts = parts(shrines, () => 2);
	const shrineImports = list => list.map(s => `import { ${s.cls}, ${camel(s.b.id)}ShrineTag } from "./biomes/${kebab(s.b.id)}-shrine";`);
	const shrineStarts = list => list.map(s => `\tnew ComponentRegistry(${camel(s.b.id)}ShrineTag, ${s.cls}, (instance) => instance.IsA("BasePart")).start();`);
	if (shrineParts.length > 1) {
		shrineParts.forEach((list, i) => {
			output.write(
				"plain",
				`server/components/generated-${i + 1}.ts`,
				[
					`// Components the generator made, part ${i + 1} of ${shrineParts.length}. Generated from seed ${seed}.`,
					`import { ComponentRegistry } from "../../shared/components";`,
					...shrineImports(list),
					"",
					`export function startPart() {`,
					...shrineStarts(list),
					`}`,
					"",
				].join("\n"),
			);
		});
	}
	output.write(
		"plain",
		"server/components/generated.ts",
		shrineParts.length > 1
			? [
					`// Components the generator made. Generated from seed ${seed}.`,
					...shrineParts.map((_, i) => `import { startPart as startPart${i + 1} } from "./generated-${i + 1}";`),
					"",
					`export function startGeneratedComponents() {`,
					...shrineParts.map((_, i) => `\tstartPart${i + 1}();`),
					`}`,
					"",
				].join("\n")
			: [
					`// Components the generator made. Generated from seed ${seed}.`,
					`import { ComponentRegistry } from "../../shared/components";`,
					...shrineImports(shrines),
					"",
					`export function startGeneratedComponents() {`,
					...shrineStarts(shrines),
					`}`,
					"",
				].join("\n"),
	);
	return {
		size,
		seed,
		coreFiles: core,
		biomes: biomes.length,
		creatures: biomes.reduce((n, b) => n + b.enemies.length, 0),
		items: biomes.reduce((n, b) => n + b.items.length, 0),
		files: output.counts,
	};
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const args = process.argv.slice(2);
	const size = args.find(a => !a.startsWith("--")) ?? "medium";
	const at = name => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
	const out = at("out") ?? path.resolve(import.meta.dirname, "../work/generated", size);
	console.log(generate({ size, seed: Number(at("seed") ?? 1), out }));
}
