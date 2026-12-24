import { BaseComponent, Component } from "@flamework/components";
import { OnStart } from "@flamework/core";
import { Tags } from "../../shared/tags";
import { EnemyHealthBillboard } from "../effects/enemy-health-billboard";

interface Attributes {
	EnemyId: number;
}

@Component({ tag: Tags.Enemy })
export class HealthBar extends BaseComponent<Attributes, Model> implements OnStart {
	private billboard?: EnemyHealthBillboard;

	onStart() {
		this.billboard = new EnemyHealthBillboard(this.instance, () => this.attributes.EnemyId);
	}

	override destroy() {
		this.billboard?.destroy();
		super.destroy();
	}
}
