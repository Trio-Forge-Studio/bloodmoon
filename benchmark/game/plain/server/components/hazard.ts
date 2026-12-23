import { TagComponent } from "../../shared/components";
import { HazardZone, hazardKind } from "../combat/hazard-zone";
import { StatusEffectName } from "../../shared/types/abilities";
import { STATUS_EFFECTS } from "../../shared/config/status-effects";
import { combat } from "../services";

interface Attributes {
	Damage?: number;
	Kind?: string;
	Interval?: number;
	Effect?: string;
}

function effectOf(value: string | undefined): StatusEffectName | undefined {
	if (value === undefined) return undefined;
	for (const [name] of pairs(STATUS_EFFECTS)) if (name === value) return name;
	return undefined;
}

/** Lava, spikes and the like: hurts whoever touches the part. */
export class Hazard extends TagComponent<Attributes, BasePart> {
	private readonly zone: HazardZone;

	constructor(instance: Instance) {
		super(instance as BasePart);
		const { Damage = 10, Kind, Interval = 1, Effect } = this.attributes;
		this.zone = new HazardZone(this.instance, { damage: Damage, kind: hazardKind(Kind), interval: Interval, effect: effectOf(Effect) }, (player, info, effect) => {
			combat.damagePlayer(player, info);
			if (effect !== undefined) combat.applyEffect(player, effect);
		});
		this.janitor.Add(this.instance.GetAttributeChangedSignal("Damage").Connect(() => {
			const damage = this.instance.GetAttribute("Damage");
			if (typeIs(damage, "number")) this.zone.configure({ damage });
		}));
	}

	onStart() {
		this.zone.start();
	}

	override destroy() {
		this.zone.destroy();
		super.destroy();
	}
}
