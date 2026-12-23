export interface KillShare {
	readonly player: Player;
	/** The fraction of the damage this player dealt. */
	readonly share: number;
	readonly killer: boolean;
}

/** Who hurt which enemy, and by how much, so that a kill can be shared with those who helped. */
export class KillTracker {
	private readonly contributions = new Map<number, Map<Player, number>>();

	record(enemy: number, player: Player, amount: number) {
		let byPlayer = this.contributions.get(enemy);
		if (!byPlayer) {
			byPlayer = new Map();
			this.contributions.set(enemy, byPlayer);
		}
		byPlayer.set(player, (byPlayer.get(player) ?? 0) + amount);
	}

	/** Everyone who did at least a tenth of the damage, and the killer whatever they did. */
	settle(enemy: number, killer: Player | undefined, minimumShare = 0.1): KillShare[] {
		const byPlayer = this.contributions.get(enemy);
		this.contributions.delete(enemy);
		const shares = new Array<KillShare>();
		let total = 0;
		if (byPlayer) for (const [, amount] of byPlayer) total += amount;
		if (byPlayer) {
			for (const [player, amount] of byPlayer) {
				const share = total > 0 ? amount / total : 0;
				if (player === killer || share >= minimumShare) shares.push({ player, share, killer: player === killer });
			}
		}
		if (killer && !shares.some((entry) => entry.killer)) shares.push({ player: killer, share: 0, killer: true });
		return shares;
	}

	forgetPlayer(player: Player) {
		for (const [, byPlayer] of this.contributions) byPlayer.delete(player);
	}

	forgetEnemy(enemy: number) {
		this.contributions.delete(enemy);
	}

	clear() {
		this.contributions.clear();
	}
}
