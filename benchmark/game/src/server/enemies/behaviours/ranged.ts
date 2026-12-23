import { BrainContext, EnemyBrain, EnemyIntent } from "../brain";
import { stepAway } from "../targeting";

/** Keeps its distance and shoots; backs off when someone gets close. */
export class RangedBrain extends EnemyBrain {
	protected decide(context: BrainContext): ReadonlyArray<EnemyIntent> {
		const target = this.pickTarget(context);
		if (!target) return [this.idle()];
		const range = this.record.definition.attackRange;
		const distance = this.distanceTo(target);
		const intents = new Array<EnemyIntent>();
		if (distance < range * 0.3) {
			intents.push({ type: "move", to: stepAway(this.record.position, target.position, this.record.speed() * context.dt) });
		} else if (distance > range * 0.9) {
			intents.push(this.chase(target, context, range * 0.6));
		}
		if (distance <= range && this.record.canAttack(context.now)) intents.push(this.strike(target, context, 1, "poison"));
		return intents;
	}
}
