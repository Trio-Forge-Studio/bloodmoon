import { DamageKind } from "../../shared/types/combat";
import { EnemyKindId } from "../../shared/types/ids";
import { EnemyRecord } from "./enemy-record";
import { nearestTarget, stepToward, TargetInfo } from "./targeting";

export type EnemyIntent =
	| { readonly type: "idle" }
	| { readonly type: "move"; readonly to: Vector3 }
	| {
			readonly type: "attack";
			readonly target: Player;
			readonly damage: number;
			readonly kind: DamageKind;
			/** Hits everyone this close to the target, too. */
			readonly area?: number;
	  }
	| { readonly type: "summon"; readonly kind: EnemyKindId; readonly count: number };

export interface BrainContext {
	readonly targets: ReadonlyArray<TargetInfo>;
	readonly now: number;
	readonly dt: number;
	readonly allies: number;
}

const IDLE: EnemyIntent = { type: "idle" };

/** Decides, a few times a second, what one enemy does next. */
export abstract class EnemyBrain {
	/** How far an enemy looks for someone to chase. */
	protected sight = 120;

	constructor(protected readonly record: EnemyRecord) {}

	think(context: BrainContext): ReadonlyArray<EnemyIntent> {
		if (this.record.effects.preventsActions()) return [IDLE];
		return this.decide(context);
	}

	protected abstract decide(context: BrainContext): ReadonlyArray<EnemyIntent>;

	protected pickTarget(context: BrainContext): TargetInfo | undefined {
		const current = this.record.target;
		if (current !== undefined) {
			const still = context.targets.find((target) => target.player === current);
			if (still && still.position.sub(this.record.position).Magnitude <= this.sight * 1.5) return still;
		}
		const found = nearestTarget(this.record.position, context.targets, this.sight);
		this.record.target = found?.player;
		return found;
	}

	protected distanceTo(target: TargetInfo) {
		return target.position.sub(this.record.position).Magnitude;
	}

	protected chase(target: TargetInfo, context: BrainContext, stopAt = this.record.definition.attackRange * 0.8): EnemyIntent {
		if (this.distanceTo(target) <= stopAt) return IDLE;
		return { type: "move", to: stepToward(this.record.position, target.position, this.record.speed() * context.dt) };
	}

	protected strike(target: TargetInfo, context: BrainContext, multiplier = 1, kind: DamageKind = "physical", area?: number): EnemyIntent {
		this.record.lastAttackAt = context.now;
		return { type: "attack", target: target.player, damage: this.record.definition.damage * multiplier, kind, area };
	}

	protected idle(): EnemyIntent {
		return IDLE;
	}
}
