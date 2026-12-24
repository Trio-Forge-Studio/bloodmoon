import { StatusEffectInfo, StatusEffectName } from "../../types/abilities";
import { DamageInfo } from "../../types/combat";
import { STATUS_EFFECTS, StatusEffectConfig } from "../../config/status-effects";

/** What an effect can do to whatever carries it. */
export interface EffectTarget {
	readonly takeDamage: (info: DamageInfo) => void;
}

export abstract class StatusEffect {
	readonly config: StatusEffectConfig;
	remaining: number;
	stacks = 1;

	constructor(
		readonly name: StatusEffectName,
		readonly source?: number,
	) {
		this.config = STATUS_EFFECTS[name];
		this.remaining = this.config.duration;
	}

	addStack() {
		this.stacks = math.min(this.stacks + 1, this.config.maxStacks);
		this.remaining = this.config.duration;
	}

	/** Advances the effect by `dt`, and says whether it is still running. */
	update(target: EffectTarget, dt: number): boolean {
		this.remaining -= dt;
		this.tick(target, math.min(dt, dt + this.remaining));
		return this.remaining > 0;
	}

	protected tick(_target: EffectTarget, _dt: number) {}

	speedMultiplier(): number {
		return 1;
	}

	/** Takes what it can of incoming damage, and answers what is left. */
	absorb(amount: number): number {
		return amount;
	}

	preventsActions(): boolean {
		return false;
	}

	isHarmful(): boolean {
		return true;
	}

	info(): StatusEffectInfo {
		return { name: this.name, duration: math.max(0, this.remaining), stacks: this.stacks, source: this.source };
	}
}

export class DamageOverTime extends StatusEffect {
	private sinceTick = 0;

	protected override tick(target: EffectTarget, dt: number) {
		const interval = this.config.tickInterval ?? 1;
		this.sinceTick += dt;
		while (this.sinceTick >= interval) {
			this.sinceTick -= interval;
			target.takeDamage({
				amount: (this.config.tickDamage ?? 1) * this.stacks,
				kind: this.config.damageKind ?? "true",
				critical: false,
				source: this.source,
			});
		}
	}
}

export class SpeedChange extends StatusEffect {
	override speedMultiplier() {
		return this.config.speedMultiplier ?? 1;
	}

	override isHarmful() {
		return this.speedMultiplier() < 1;
	}
}

export class Stun extends SpeedChange {
	override preventsActions() {
		return true;
	}
}

export class Shield extends StatusEffect {
	private capacity = 40;

	override absorb(amount: number) {
		const blocked = math.min(this.capacity, amount);
		this.capacity -= blocked;
		if (this.capacity <= 0) this.remaining = 0;
		return amount - blocked;
	}

	override addStack() {
		super.addStack();
		this.capacity = 40;
	}

	override isHarmful() {
		return false;
	}
}

export function createEffect(name: StatusEffectName, source?: number): StatusEffect {
	switch (name) {
		case "stunned":
			return new Stun(name, source);
		case "shielded":
			return new Shield(name, source);
		default:
			return STATUS_EFFECTS[name].tickDamage !== undefined ? new DamageOverTime(name, source) : new SpeedChange(name, source);
	}
}
