import { BrainContext, EnemyBrain, EnemyIntent } from "../brain";

/** Slow, and slams the ground around whoever it reaches. Angrier when hurt. */
export class TankBrain extends EnemyBrain {
	protected override sight = 80;

	protected decide(context: BrainContext): ReadonlyArray<EnemyIntent> {
		const target = this.pickTarget(context);
		if (!target) return [this.idle()];
		const enraged = this.record.healthFraction() < 0.3;
		if (this.distanceTo(target) <= this.record.definition.attackRange) {
			if (!this.record.canAttack(context.now, enraged ? 0.6 : 1)) return [this.idle()];
			return [this.strike(target, context, enraged ? 1.5 : 1, "physical", 8)];
		}
		return [this.chase(target, context)];
	}
}
