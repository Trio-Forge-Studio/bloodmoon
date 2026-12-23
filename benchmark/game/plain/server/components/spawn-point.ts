import { TagComponent } from "../../shared/components";
import { spawnPoints } from "../rounds/arena";

interface Attributes {
	Weight?: number;
}

/** A part enemies may come from. Heavier ones are picked more often. */
export class SpawnPoint extends TagComponent<Attributes, BasePart> {
	constructor(instance: Instance) {
		super(instance as BasePart);
	}

	onStart() {
		this.instance.Transparency = 1;
		this.instance.CanCollide = false;
		spawnPoints.add(this.instance, this.attributes.Weight ?? 1);
		this.janitor.Add(
			this.instance.GetAttributeChangedSignal("Weight").Connect(() => spawnPoints.add(this.instance, this.attributes.Weight ?? 1)),
		);
	}

	override destroy() {
		spawnPoints.remove(this.instance);
		super.destroy();
	}
}
