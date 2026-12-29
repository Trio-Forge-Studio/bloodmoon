import { BaseComponent, Component } from "@flamework/components";
import { OnStart } from "@flamework/core";
import { Emitter } from "../util/signal";
export interface HealthAttributes { health: number; maxHealth: number; team?: "red" | "blue"; tint?: Color3 }
@Component({ tag: "Health", defaults: { health: 100, maxHealth: 100 } })
export class Health<A extends HealthAttributes = HealthAttributes, I extends Model = Model & { Humanoid: Humanoid; Parts: Folder & { Head?: BasePart } }> extends BaseComponent<A, I> implements OnStart {
	readonly died = new Emitter<[killer?: Player]>();
	onStart() { this.onAttributeChanged("health", (now, old) => { if (now <= 0 && old! > 0) this.died.fire(); }); }
	damage(amount: number) { this.attributes.health = math.max(0, this.attributes.health - amount); this.attributes.health -= 0; }
}
