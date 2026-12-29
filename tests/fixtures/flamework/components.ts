// Components: attributes, instance guards and attribute writes.
import { OnStart } from "@flamework/core";
import { BaseComponent, Component, Components } from "@flamework/components";

interface Attributes {
	health: number;
	team?: string;
}

@Component({ tag: "Enemy", defaults: { health: 100 } })
export class Enemy extends BaseComponent<Attributes, Model & { Head: Part }> implements OnStart {
	onStart() {
		this.attributes.health = 10;
		this.attributes.health += 5;
		this.attributes.health++;
		print(this.attributes.health--);
		this.attributes["team"] = "red";
		delete this.attributes.team;
	}
}

@Component()
export class Boss extends Enemy {}

export function find(components: Components, instance: Instance) {
	return components.getComponent<Enemy>(instance);
}
