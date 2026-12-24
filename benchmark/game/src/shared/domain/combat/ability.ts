import { AbilityDefinition, TargetingMode } from "../../types/abilities";
import { AbilityId } from "../../types/ids";
import { ABILITIES } from "../../config/abilities";
import { flatDistance, withinCone } from "../../util/math";

export interface AbilityCandidate {
	readonly id: number;
	readonly position: Vector3;
}

export interface AbilityCast {
	readonly origin: Vector3;
	readonly aim: Vector3;
	readonly candidates: ReadonlyArray<AbilityCandidate>;
}

export interface AbilityHit {
	readonly id: number;
	/** How much of the ability's power reaches this target. */
	readonly scale: number;
}

export interface AbilityOutcome {
	readonly center: Vector3;
	readonly hits: ReadonlyArray<AbilityHit>;
	readonly movement?: Vector3;
}

export abstract class Ability {
	abstract readonly mode: TargetingMode;

	constructor(readonly definition: AbilityDefinition) {}

	cast(input: AbilityCast): AbilityOutcome {
		const center = this.centerOf(input);
		const hits = new Array<AbilityHit>();
		for (const candidate of input.candidates) {
			const scale = this.scaleAt(candidate.position, center, input);
			if (scale > 0) hits.push({ id: candidate.id, scale });
		}
		return { center, hits, movement: this.movementOf(input) };
	}

	protected abstract centerOf(input: AbilityCast): Vector3;

	protected abstract scaleAt(position: Vector3, center: Vector3, input: AbilityCast): number;

	protected movementOf(_input: AbilityCast): Vector3 | undefined {
		return undefined;
	}

	protected radius() {
		return this.definition.radius ?? 0;
	}

	/** `aim`, pulled back to the ability's range. */
	protected clampedAim(input: AbilityCast): Vector3 {
		const offset = input.aim.sub(input.origin);
		if (offset.Magnitude <= this.definition.range) return input.aim;
		return input.origin.add(offset.Unit.mul(this.definition.range));
	}
}

class SelfAbility extends Ability {
	readonly mode = "self";

	protected centerOf(input: AbilityCast) {
		return input.origin;
	}

	protected scaleAt(position: Vector3, center: Vector3) {
		return flatDistance(position, center) <= this.radius() ? 1 : 0;
	}
}

class DirectionAbility extends Ability {
	readonly mode = "direction";

	protected centerOf(input: AbilityCast) {
		return input.origin;
	}

	protected scaleAt(position: Vector3, center: Vector3, input: AbilityCast) {
		if (this.definition.power <= 0) return 0;
		if (position.sub(center).Magnitude > this.definition.range) return 0;
		return withinCone(center, this.forward(input), position, 100) ? 1 : 0;
	}

	protected override movementOf(input: AbilityCast) {
		// A direction ability without power only moves its caster: a dash.
		return this.definition.power <= 0 ? this.forward(input).mul(this.definition.range) : undefined;
	}

	private forward(input: AbilityCast) {
		const flat = input.aim.sub(input.origin).mul(new Vector3(1, 0, 1));
		return flat.Magnitude < 1e-3 ? new Vector3(0, 0, -1) : flat.Unit;
	}
}

class PointAbility extends Ability {
	readonly mode = "point";

	protected centerOf(input: AbilityCast) {
		return this.clampedAim(input);
	}

	protected scaleAt(position: Vector3, center: Vector3) {
		return position.sub(center).Magnitude <= this.radius() ? 1 : 0;
	}
}

class AreaAbility extends Ability {
	readonly mode = "area";

	protected centerOf(input: AbilityCast) {
		return this.clampedAim(input);
	}

	protected scaleAt(position: Vector3, center: Vector3) {
		const distance = position.sub(center).Magnitude;
		const radius = this.radius();
		// Full power at the centre, half at the edge.
		return distance > radius ? 0 : 1 - 0.5 * (distance / math.max(radius, 1));
	}
}

const MAKERS: { readonly [M in TargetingMode]: (definition: AbilityDefinition) => Ability } = {
	self: (definition) => new SelfAbility(definition),
	direction: (definition) => new DirectionAbility(definition),
	point: (definition) => new PointAbility(definition),
	area: (definition) => new AreaAbility(definition),
};

const made = new Map<AbilityId, Ability>();

export function abilityOf(id: AbilityId): Ability | undefined {
	const existing = made.get(id);
	if (existing) return existing;
	const definition = ABILITIES.get(id);
	if (!definition) return undefined;
	const ability = MAKERS[definition.targeting](definition);
	made.set(id, ability);
	return ability;
}
