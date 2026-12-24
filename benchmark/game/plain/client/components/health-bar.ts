import { TagComponent } from "../../shared/components";
import { EnemyHealthBillboard } from "../effects/enemy-health-billboard";

interface Attributes {
	EnemyId?: number;
}

export class HealthBar extends TagComponent<Attributes, Model> {
	private billboard?: EnemyHealthBillboard;

	constructor(instance: Instance) {
		super(instance as Model);
	}

	onStart() {
		this.billboard = new EnemyHealthBillboard(this.instance, () => this.attributes.EnemyId);
	}

	override destroy() {
		this.billboard?.destroy();
		super.destroy();
	}
}
