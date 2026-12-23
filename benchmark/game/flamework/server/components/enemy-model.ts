import { BaseComponent, Component } from "@flamework/components";
import { Dependency, OnStart } from "@flamework/core";
import { Tags } from "../../shared/tags";
import { EnemyService } from "../services/enemy-service";

interface Attributes {
	EnemyId: number;
}

/** The model of an enemy: removed when its record is gone, and kept out of the clients' physics. */
@Component({ tag: Tags.Enemy })
export class EnemyModel extends BaseComponent<Attributes, Model> implements OnStart {
	private readonly enemies = Dependency<EnemyService>();

	onStart() {
		if (this.enemies.positionOf(this.attributes.EnemyId) === undefined) {
			this.instance.Destroy();
			return;
		}
		for (const part of this.instance.GetDescendants()) {
			if (part.IsA("BasePart") && !part.Anchored) part.SetNetworkOwner(undefined);
		}
	}
}
