import { TagComponent } from "../../shared/components";
import { enemies } from "../services";

interface Attributes {
	EnemyId?: number;
}

/** The model of an enemy: removed when its record is gone, and kept out of the clients' physics. */
export class EnemyModel extends TagComponent<Attributes, Model> {
	constructor(instance: Instance) {
		super(instance as Model);
	}

	onStart() {
		const id = this.attributes.EnemyId;
		if (id === undefined || enemies.positionOf(id) === undefined) {
			this.instance.Destroy();
			return;
		}
		for (const part of this.instance.GetDescendants()) {
			if (part.IsA("BasePart") && !part.Anchored) part.SetNetworkOwner(undefined);
		}
	}
}
