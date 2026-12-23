import { BrainContext, EnemyBrain, EnemyIntent } from "../brain";
import { pointOnCircle, stepToward } from "../targeting";

/** Circles its target with the others of its kind, then darts in. */
export class SwarmBrain extends EnemyBrain {
	private readonly angle = (this.record.id * 2.399963) % (math.pi * 2);
	private orbit = 0;

	protected decide(context: BrainContext): ReadonlyArray<EnemyIntent> {
		const target = this.pickTarget(context);
		if (!target) return [this.idle()];
		const reach = this.record.definition.attackRange;
		if (this.distanceTo(target) <= reach && this.record.canAttack(context.now)) {
			return [this.strike(target, context, context.allies > 20 ? 1.25 : 1)];
		}
		this.orbit += context.dt * 0.8;
		const radius = this.record.canAttack(context.now) ? reach * 0.5 : reach * 3;
		const spot = pointOnCircle(target.position, radius, this.angle + this.orbit);
		return [{ type: "move", to: stepToward(this.record.position, spot, this.record.speed() * context.dt) }];
	}
}
