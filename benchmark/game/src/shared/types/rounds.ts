import { ArenaId, EnemyKindId } from "./ids";

export type RoundPhase =
	| { readonly name: "lobby"; readonly playersNeeded: number }
	| { readonly name: "intermission"; readonly endsAt: number }
	| { readonly name: "wave"; readonly wave: number; readonly enemiesLeft: number }
	| { readonly name: "breather"; readonly wave: number; readonly endsAt: number }
	| { readonly name: "results"; readonly outcome: RoundOutcome; readonly endsAt: number };

export type RoundPhaseName = RoundPhase["name"];

export type RoundOutcome = "victory" | "defeat" | "abandoned";

export interface WaveEntry {
	readonly enemy: EnemyKindId;
	readonly count: number;
	/** Seconds between two spawns of this entry. */
	readonly interval: number;
	readonly delay?: number;
}

export interface WaveDefinition {
	readonly entries: ReadonlyArray<WaveEntry>;
	readonly bonusCoins: number;
	readonly isBossWave?: boolean;
}

export interface ArenaDefinition {
	readonly id: ArenaId;
	readonly name: string;
	readonly waves: ReadonlyArray<WaveDefinition>;
	readonly minLevel: number;
	readonly lighting: { readonly ambient: Color3; readonly fogEnd: number };
}

export interface PlayerRoundStats {
	readonly userId: number;
	readonly kills: number;
	readonly damageDealt: number;
	readonly damageTaken: number;
	readonly deaths: number;
	readonly coinsEarned: number;
}

export interface RoundSummary {
	readonly arena: ArenaId;
	readonly outcome: RoundOutcome;
	readonly wavesCleared: number;
	readonly duration: number;
	readonly players: ReadonlyArray<PlayerRoundStats>;
}
