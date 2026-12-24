import { StatusEffectInfo, StatusEffectName } from "../../types/abilities";
import { Resistances } from "./damage";
import { createEffect, EffectTarget, StatusEffect } from "./status-effect";

/** The status effects on one creature: stacking, ticking, expiry, and what they add up to. */
export class EffectContainer {
	private readonly effects = new Map<StatusEffectName, StatusEffect>();
	private version = 0;

	constructor(
		private readonly target: EffectTarget,
		private readonly resistances: Resistances = {},
	) {}

	/** Applies `name`, or adds a stack to it. Answers false when the carrier is immune. */
	apply(name: StatusEffectName, source?: number): boolean {
		const resisted = this.resistances[name] ?? 0;
		if (resisted >= 1) return false;
		const existing = this.effects.get(name);
		if (existing) {
			existing.addStack();
		} else {
			const effect = createEffect(name, source);
			effect.remaining *= 1 - resisted;
			this.effects.set(name, effect);
		}
		this.version++;
		return true;
	}

	update(dt: number) {
		const expired = new Array<StatusEffectName>();
		for (const [name, effect] of this.effects) {
			if (!effect.update(this.target, dt)) expired.push(name);
		}
		for (const name of expired) this.effects.delete(name);
		if (!expired.isEmpty()) this.version++;
	}

	remove(name: StatusEffectName) {
		if (this.effects.delete(name)) this.version++;
	}

	/** Removes every harmful effect; answers how many went. */
	cleanse(): number {
		let removed = 0;
		for (const [name, effect] of this.effects) {
			if (effect.isHarmful()) {
				this.effects.delete(name);
				removed++;
			}
		}
		if (removed > 0) this.version++;
		return removed;
	}

	clear() {
		if (this.effects.isEmpty()) return;
		this.effects.clear();
		this.version++;
	}

	has(name: StatusEffectName) {
		return this.effects.has(name);
	}

	speedMultiplier(): number {
		let multiplier = 1;
		for (const [, effect] of this.effects) multiplier *= effect.speedMultiplier();
		return multiplier;
	}

	preventsActions(): boolean {
		for (const [, effect] of this.effects) if (effect.preventsActions()) return true;
		return false;
	}

	absorb(amount: number): number {
		let left = amount;
		for (const [, effect] of this.effects) {
			if (left <= 0) break;
			left = effect.absorb(left);
		}
		return left;
	}

	currentVersion() {
		return this.version;
	}

	snapshot(): StatusEffectInfo[] {
		const list = new Array<StatusEffectInfo>();
		for (const [, effect] of this.effects) list.push(effect.info());
		list.sort((a, b) => a.name < b.name);
		return list;
	}
}
