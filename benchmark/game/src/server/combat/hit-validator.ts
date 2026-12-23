import { AttackRequest } from "../../shared/types/combat";
import { AttackerState, checkAttack, HitRejection, Reach } from "../../shared/domain/combat/hit-check";
import { RateLimiter } from "../../shared/util/rate-limiter";
import { Result, err } from "../../shared/util/result";
import { Logger } from "../../shared/util/logger";

export type AttackRejection = HitRejection | "rate-limited";

const log = new Logger("hits");

/** Remembers each player's attacks, to turn away those that could not have happened. */
export class HitValidator {
	private readonly states = new Map<Player, AttackerState>();
	private readonly rejected = new Map<Player, number>();
	private readonly limiter = new RateLimiter<Player>(8, 12);

	validate(player: Player, request: AttackRequest, reach: Reach, position: Vector3): Result<Vector3, AttackRejection> {
		if (!this.limiter.take(player)) return this.reject(player, "rate-limited");
		let state = this.states.get(player);
		if (!state) {
			state = { lastSequence: -1, lastAttackAt: -math.huge };
			this.states.set(player, state);
		}
		const result = checkAttack(request, state, position, reach, os.clock());
		return result.ok ? result : this.reject(player, result.error);
	}

	rejections(player: Player) {
		return this.rejected.get(player) ?? 0;
	}

	forget(player: Player) {
		this.states.delete(player);
		this.rejected.delete(player);
		this.limiter.forget(player);
	}

	private reject(player: Player, reason: AttackRejection) {
		const count = (this.rejected.get(player) ?? 0) + 1;
		this.rejected.set(player, count);
		if (count % 25 === 0) log.warn(`${player.Name} has had ${count} attacks rejected, the last for ${reason}`);
		return err(reason);
	}
}
