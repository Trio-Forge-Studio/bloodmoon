import { EnemyDefinition, EnemySnapshot } from "../../shared/types/enemies";
import { EffectContainer } from "../../shared/domain/combat/effect-container";

/** One living enemy, as the server simulates it. A model, when there is one, only follows. */
export class EnemyRecord {
	readonly maxHealth: number;
	readonly effects: EffectContainer;
	readonly spawnedAt = os.clock();
	health: number;
	position: Vector3;
	facing = new Vector3(0, 0, -1);
	lastAttackAt = -math.huge;
	target?: Player;
	model?: Model;
	/** The user id of whoever last hurt it, so that damage over time can still credit a kill. */
	lastHitBy?: number;

	constructor(
		readonly id: number,
		readonly definition: EnemyDefinition,
		position: Vector3,
		healthScale = 1,
	) {
		this.maxHealth = math.max(1, math.floor(definition.health * healthScale));
		this.health = this.maxHealth;
		this.position = position;
		this.effects = new EffectContainer(
			{
				takeDamage: (info) => {
					if (info.source !== undefined && info.source > 0) this.lastHitBy = info.source;
					this.hurt(info.amount);
				},
			},
			definition.resistances,
		);
	}

	/** Answers whether that was the end of it. */
	hurt(amount: number): boolean {
		this.health = math.max(0, this.health - amount);
		return this.health <= 0;
	}

	isAlive() {
		return this.health > 0;
	}

	healthFraction() {
		return this.health / this.maxHealth;
	}

	canAttack(now: number, cooldownScale = 1) {
		return now - this.lastAttackAt >= this.definition.attackCooldown * cooldownScale && !this.effects.preventsActions();
	}

	speed() {
		return this.definition.speed * this.effects.speedMultiplier();
	}

	moveTo(position: Vector3) {
		const offset = position.sub(this.position);
		if (offset.Magnitude > 1e-3) this.facing = offset.Unit;
		this.position = position;
	}

	snapshot(): EnemySnapshot {
		return { id: this.id, kind: this.definition.id, health: this.health, maxHealth: this.maxHealth, position: this.position };
	}
}
