import { PlayerRoundStats } from "../../types/rounds";
import { maxBy } from "../../util/array";

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

export type CountedStat = Exclude<keyof PlayerRoundStats, "userId">;

const WEIGHTS: { readonly [S in CountedStat]: number } = {
	kills: 10,
	damageDealt: 0.1,
	damageTaken: -0.02,
	deaths: -25,
	coinsEarned: 0.5,
};

/** One round's numbers per player. */
export class RoundScoreboard {
	private readonly rows = new Map<number, Mutable<PlayerRoundStats>>();

	static score(row: PlayerRoundStats): number {
		let total = 0;
		for (const [stat, weight] of pairs(WEIGHTS)) total += row[stat] * weight;
		return total;
	}

	join(userId: number) {
		this.rowOf(userId);
	}

	add(userId: number, stat: CountedStat, amount = 1) {
		const row = this.rowOf(userId);
		row[stat] += amount;
	}

	get(userId: number): PlayerRoundStats | undefined {
		return this.rows.get(userId);
	}

	snapshot(): PlayerRoundStats[] {
		const list = new Array<PlayerRoundStats>();
		for (const [, row] of this.rows) list.push({ ...row });
		list.sort((a, b) => RoundScoreboard.score(a) > RoundScoreboard.score(b));
		return list;
	}

	mvp(): PlayerRoundStats | undefined {
		return maxBy(this.snapshot(), (row) => RoundScoreboard.score(row));
	}

	reset() {
		this.rows.clear();
	}

	private rowOf(userId: number): Mutable<PlayerRoundStats> {
		let row = this.rows.get(userId);
		if (!row) {
			row = { userId, kills: 0, damageDealt: 0, damageTaken: 0, deaths: 0, coinsEarned: 0 };
			this.rows.set(userId, row);
		}
		return row;
	}
}
