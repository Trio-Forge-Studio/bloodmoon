import { BaseComponent, Component } from "@flamework/components";
import { OnStart } from "@flamework/core";
import { Tags } from "../../shared/tags";
import { spawnPoints } from "../rounds/arena";

interface Attributes {
	Weight?: number;
}

/** A part enemies may come from. Heavier ones are picked more often. */
@Component({ tag: Tags.SpawnPoint })
export class SpawnPoint extends BaseComponent<Attributes, BasePart> implements OnStart {
	onStart() {
		this.instance.Transparency = 1;
		this.instance.CanCollide = false;
		spawnPoints.add(this.instance, this.attributes.Weight ?? 1);
		this.onAttributeChanged("Weight", (weight) => spawnPoints.add(this.instance, weight ?? 1));
	}

	override destroy() {
		spawnPoints.remove(this.instance);
		super.destroy();
	}
}
