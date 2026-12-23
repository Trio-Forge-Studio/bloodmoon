import { BaseComponent, Component, Components } from "@flamework/components";
import { OnStart } from "@flamework/core";
import { Health, HealthAttributes } from "shared/components/health";
@Component({ tag: "Lava" })
export class Lava extends BaseComponent<{ damage: number }, BasePart> implements OnStart {
	constructor(private components: Components) { super(); }
	onStart() {
		print(this.instance.Touched.Connect((part) => {
			const model = part.FindFirstAncestorOfClass("Model");
			if (model) this.components.getComponent<Health>(model)?.damage(this.attributes.damage);
		}));
	}
}
@Component({ tag: "Boss" })
export class Boss extends Health<HealthAttributes & { phase: number }, Model & { Humanoid: Humanoid; Parts: Folder & { Head?: BasePart }; Weapon: Tool }> {
	next() { this.attributes.phase++; return this.instance.Weapon.Name; }
}
