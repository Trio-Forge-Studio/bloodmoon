import { AttackRequest } from "../../types/combat";
import { GAME } from "../../config/game";
import { Result, err, ok } from "../../util/result";
import { AbilityCandidate } from "./ability";
import { withinCone } from "../../util/math";

export type HitRejection = "too-fast" | "out-of-order" | "too-far" | "bad-direction";

export interface AttackerState {
	lastSequence: number;
	lastAttackAt: number;
}

export interface Reach {
	readonly range: number;
	readonly cooldown: number;
}

/**
 * Checks an attack a client claims to have made: in order, not faster than the weapon allows,
 * from about where the server thinks the attacker stands. Answers the direction to use.
 */
export function checkAttack(
	request: AttackRequest,
	state: AttackerState,
	actual: Vector3,
	reach: Reach,
	now: number,
): Result<Vector3, HitRejection> {
	if (request.sequence <= state.lastSequence) return err("out-of-order");
	if (now - state.lastAttackAt < reach.cooldown / GAME.attackLeniency) return err("too-fast");
	if (request.origin.sub(actual).Magnitude > 10 * GAME.attackLeniency) return err("too-far");
	const direction = request.direction;
	if (direction.Magnitude < 0.5 || direction.Magnitude > 1.5) return err("bad-direction");
	state.lastSequence = request.sequence;
	state.lastAttackAt = now;
	return ok(direction.Unit);
}

/** The candidates within `range` in front of `origin`, nearest first. */
export function targetsInReach(
	origin: Vector3,
	direction: Vector3,
	range: number,
	candidates: ReadonlyArray<AbilityCandidate>,
	angle = 70,
): AbilityCandidate[] {
	const found = candidates.filter(
		(candidate) =>
			candidate.position.sub(origin).Magnitude <= range * GAME.attackLeniency &&
			withinCone(origin, direction, candidate.position, angle),
	);
	found.sort((a, b) => a.position.sub(origin).Magnitude < b.position.sub(origin).Magnitude);
	return found;
}
