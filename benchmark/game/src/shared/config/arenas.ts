import { ArenaId, arenaId, enemyKindId } from "../types/ids";
import { ArenaDefinition, WaveDefinition } from "../types/rounds";
import { EXTRA_ARENAS } from "./content";

const husk = enemyKindId("husk");
const imp = enemyKindId("cinder_imp");
const archer = enemyKindId("bog_archer");
const warden = enemyKindId("stone_warden");
const wraith = enemyKindId("lantern_wraith");

function ramp(waves: number, build: (wave: number) => WaveDefinition): WaveDefinition[] {
	const list = new Array<WaveDefinition>();
	for (let wave = 1; wave <= waves; wave++) list.push(build(wave));
	return list;
}

const BASE_ARENAS: ReadonlyArray<ArenaDefinition> = [
	{
		id: arenaId("hollow_field"),
		name: "Hollow Field",
		minLevel: 1,
		lighting: { ambient: Color3.fromRGB(70, 70, 90), fogEnd: 400 },
		waves: ramp(10, (wave) => ({
			entries: [
				{ enemy: husk, count: 4 + wave * 2, interval: 1.5 },
				...(wave >= 3 ? [{ enemy: imp, count: wave * 2, interval: 0.6, delay: 5 }] : []),
				...(wave >= 6 ? [{ enemy: archer, count: wave - 4, interval: 3, delay: 8 }] : []),
			],
			bonusCoins: 10 * wave,
		})),
	},
	{
		id: arenaId("ember_quarry"),
		name: "Ember Quarry",
		minLevel: 8,
		lighting: { ambient: Color3.fromRGB(110, 60, 40), fogEnd: 250 },
		waves: ramp(15, (wave) => ({
			entries: [
				{ enemy: imp, count: 6 + wave * 3, interval: 0.4 },
				{ enemy: archer, count: math.floor(wave / 2) + 1, interval: 2.5, delay: 4 },
				...(wave % 5 === 0 ? [{ enemy: warden, count: wave / 5, interval: 10, delay: 10 }] : []),
			],
			bonusCoins: 20 * wave,
		})),
	},
	{
		id: arenaId("wraith_hollow"),
		name: "Wraith Hollow",
		minLevel: 15,
		lighting: { ambient: Color3.fromRGB(30, 30, 60), fogEnd: 150 },
		waves: [
			...ramp(9, (wave) => ({
				entries: [
					{ enemy: husk, count: 10 + wave * 2, interval: 0.8 },
					{ enemy: warden, count: math.ceil(wave / 3), interval: 8, delay: 6 },
				],
				bonusCoins: 40 * wave,
			})),
			{ entries: [{ enemy: wraith, count: 1, interval: 0 }], bonusCoins: 1000, isBossWave: true },
		],
	},
];

export const ARENAS: ReadonlyArray<ArenaDefinition> = [...BASE_ARENAS, ...EXTRA_ARENAS];

export function getArena(id: ArenaId) {
	return ARENAS.find((arena) => arena.id === id);
}
