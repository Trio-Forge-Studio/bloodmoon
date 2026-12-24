import { GAME } from "../../config/game";
import { PlayerData } from "../../types/player-data";
import { createDefaultData, DEFAULT_SETTINGS } from "./defaults";
import { isPlayerData } from "./validate";

type Raw = Record<string, unknown>;

interface Migration {
	/** The version this migration turns data into. */
	readonly to: number;
	readonly describe: string;
	readonly apply: (data: Raw) => Raw;
}

/**
 * Every change to the shape of saved data since launch, oldest first. Each only ever reads what
 * the version before it wrote.
 */
const MIGRATIONS: ReadonlyArray<Migration> = [
	{
		to: 2,
		describe: "Settings moved out of the root, and keybinds added",
		apply: (data) => {
			const { musicVolume, effectsVolume } = data as Raw & { musicVolume?: number; effectsVolume?: number };
			const rest = table.clone(data) as Record<string, unknown>;
			rest.musicVolume = undefined;
			rest.effectsVolume = undefined;
			return {
				...rest,
				settings: {
					...DEFAULT_SETTINGS,
					musicVolume: musicVolume ?? DEFAULT_SETTINGS.musicVolume,
					effectsVolume: effectsVolume ?? DEFAULT_SETTINGS.effectsVolume,
				},
			};
		},
	},
	{
		to: 3,
		describe: "Login streaks and discovered items",
		apply: (data) => {
			const inventory = (data.inventory as ReadonlyArray<{ item: string }> | undefined) ?? [];
			const discovered = new Set<string>();
			for (const stack of inventory) discovered.add(stack.item);
			const list = new Array<string>();
			for (const item of discovered) list.push(item);
			return { ...data, discovered: list, loginStreak: 1, lastLogin: os.time() };
		},
	},
];

export type MigrationOutcome =
	| { readonly kind: "fresh"; readonly data: PlayerData }
	| { readonly kind: "current"; readonly data: PlayerData }
	| { readonly kind: "migrated"; readonly data: PlayerData; readonly from: number; readonly steps: ReadonlyArray<string> }
	| { readonly kind: "reset"; readonly data: PlayerData; readonly reason: string };

/** Brings saved data of any past version up to the current one. */
export function migrate(raw: unknown): MigrationOutcome {
	if (raw === undefined) return { kind: "fresh", data: createDefaultData() };
	if (!typeIs(raw, "table")) return { kind: "reset", data: createDefaultData(), reason: "saved data is not a table" };

	let data = raw as Raw;
	const from = typeIs(data.version, "number") ? data.version : 1;
	if (from > GAME.dataVersion) return { kind: "reset", data: createDefaultData(), reason: `version ${from} is from the future` };

	const steps = new Array<string>();
	for (const migration of MIGRATIONS) {
		if (migration.to <= from) continue;
		data = { ...migration.apply(data), version: migration.to };
		steps.push(migration.describe);
	}

	// Fields added later than the saved version are filled from the defaults.
	const filled = { ...(createDefaultData() as unknown as Raw), ...data };
	if (!isPlayerData(filled)) return { kind: "reset", data: createDefaultData(), reason: "saved data does not validate" };
	return steps.isEmpty() ? { kind: "current", data: filled } : { kind: "migrated", data: filled, from, steps };
}

export function latestVersion() {
	return MIGRATIONS.reduce((latest, migration) => math.max(latest, migration.to), 1);
}
