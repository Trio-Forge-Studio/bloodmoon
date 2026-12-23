import { enemiesWithBehaviour } from "../../../shared/config/enemies";
import { BrainContext, EnemyBrain, EnemyIntent } from "../brain";

type BossPhase = "stalk" | "summon" | "frenzy";

const SUMMON_EVERY = 15;

/** Three moods, by how much health is left: it stalks, then calls for help, then loses its temper. */
export class BossBrain extends EnemyBrain {
	protected override sight = 250;
	private mood: BossPhase = "stalk";
	private lastSummon = -math.huge;

	protected decide(context: BrainContext): ReadonlyArray<EnemyIntent> {
		const intents = new Array<EnemyIntent>();
		const mood = this.moodFor(this.record.healthFraction());
		if (mood !== this.mood) {
			this.mood = mood;
			// Each change of mood calls a wave of helpers at once.
			this.lastSummon = -math.huge;
		}
		if (this.mood !== "stalk" && context.now - this.lastSummon >= SUMMON_EVERY) {
			const helper = enemiesWithBehaviour("swarm")[0];
			if (helper) {
				intents.push({ type: "summon", kind: helper.id, count: this.mood === "frenzy" ? 10 : 6 });
				this.lastSummon = context.now;
			}
		}
		const target = this.pickTarget(context);
		if (!target) {
			intents.push(this.idle());
			return intents;
		}
		const frenzied = this.mood === "frenzy";
		if (this.distanceTo(target) <= this.record.definition.attackRange) {
			if (this.record.canAttack(context.now, frenzied ? 0.5 : 1)) {
				intents.push(this.strike(target, context, frenzied ? 1.4 : 1, "fire", frenzied ? 14 : 6));
			}
		} else {
			intents.push(this.chase(target, context));
		}
		return intents;
	}

	private moodFor(fraction: number): BossPhase {
		if (fraction > 0.66) return "stalk";
		if (fraction > 0.33) return "summon";
		return "frenzy";
	}
}
