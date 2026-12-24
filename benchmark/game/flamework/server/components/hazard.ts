import { BaseComponent, Component } from "@flamework/components";
import { Dependency, OnStart } from "@flamework/core";
import { Tags } from "../../shared/tags";
import { DamageKind } from "../../shared/types/combat";
import { StatusEffectName } from "../../shared/types/abilities";
import { HazardZone } from "../combat/hazard-zone";
import { CombatService } from "../services/combat-service";

interface Attributes {
	Damage: number;
	Kind: DamageKind;
	Interval: number;
	Effect?: StatusEffectName;
}

/** Lava, spikes and the like: hurts whoever touches the part. */
@Component({ tag: Tags.Hazard, defaults: { Damage: 10, Kind: "physical", Interval: 1 } })
export class Hazard extends BaseComponent<Attributes, BasePart> implements OnStart {
	private readonly combat = Dependency<CombatService>();
	private zone?: HazardZone;

	onStart() {
		const { Damage, Kind, Interval, Effect } = this.attributes;
		this.zone = new HazardZone(this.instance, { damage: Damage, kind: Kind, interval: Interval, effect: Effect }, (player, info, effect) => {
			this.combat.damagePlayer(player, info);
			if (effect !== undefined) this.combat.applyEffect(player, effect);
		});
		this.zone.start();
		this.onAttributeChanged("Damage", (damage) => this.zone?.configure({ damage }));
	}

	override destroy() {
		this.zone?.destroy();
		super.destroy();
	}
}
