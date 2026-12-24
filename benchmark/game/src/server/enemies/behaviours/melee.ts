import { BrainContext, EnemyBrain, EnemyIntent } from "../brain";

/** Walks straight at the nearest player and hits them. */
export class MeleeBrain extends EnemyBrain {
	protected decide(context: BrainContext): ReadonlyArray<EnemyIntent> {
		const target = this.pickTarget(context);
		if (!target) return [this.idle()];
		if (this.distanceTo(target) <= this.record.definition.attackRange) {
			return this.record.canAttack(context.now) ? [this.strike(target, context)] : [this.idle()];
		}
		return [this.chase(target, context)];
	}
}
