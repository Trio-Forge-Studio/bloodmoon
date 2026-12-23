import { DamageInfo } from "../../shared/types/combat";
import { EffectContainer } from "../../shared/domain/combat/effect-container";
import { resolveIncoming, scaleDamage } from "../../shared/domain/combat/damage";

export type Stage<C> = (context: C) => C | undefined;

/** Named steps a value goes through in order. A step that answers undefined stops it. */
export class Pipeline<C extends object> {
	private readonly stages = new Array<{ readonly name: string; readonly run: Stage<C> }>();

	use(name: string, run: Stage<C>): this {
		this.stages.push({ name, run });
		return this;
	}

	run(context: C): C | undefined {
		let current: C | undefined = context;
		for (const stage of this.stages) {
			current = stage.run(current);
			if (current === undefined) return undefined;
		}
		return current;
	}

	names(): string[] {
		return this.stages.map((stage) => stage.name);
	}
}

export interface IncomingContext {
	readonly player: Player;
	readonly info: DamageInfo;
	readonly amount: number;
	readonly defense: number;
	readonly effects: EffectContainer;
}

/** What happens to damage on its way to a player. */
export function createIncomingPipeline(isProtected: (player: Player) => boolean) {
	return new Pipeline<IncomingContext>()
		.use("spawn-protection", (context) => (isProtected(context.player) ? undefined : context))
		.use("mitigation", (context) => ({ ...context, amount: resolveIncoming(context.info, context.defense) }))
		.use("shield", (context) => ({ ...context, amount: context.effects.absorb(context.amount) }))
		.use("floor", (context) => (context.amount <= 0 ? undefined : { ...context, amount: math.floor(context.amount) }));
}

export interface OutgoingContext {
	readonly attacker: Player;
	readonly target: number;
	readonly info: DamageInfo;
	readonly distance: number;
	readonly range: number;
}

/** What happens to a player's damage on its way to an enemy. */
export function createOutgoingPipeline() {
	return new Pipeline<OutgoingContext>()
		.use("falloff", (context) => {
			// Past 70% of a weapon's reach, damage falls off to half at its end.
			const far = context.distance / math.max(context.range, 1);
			if (far <= 0.7) return context;
			return { ...context, info: scaleDamage(context.info, 1 - math.clamp((far - 0.7) / 0.6, 0, 0.5)) };
		})
		.use("minimum", (context) => (context.info.amount < 1 ? { ...context, info: { ...context.info, amount: 1 } } : context));
}
