import { BaseComponent, Component } from "@flamework/components";
import { OnStart } from "@flamework/core";
import { Tags } from "../../shared/tags";
import { NameplateBillboard } from "../effects/nameplate-billboard";

interface Attributes {
	DisplayName: string;
	Title?: string;
}

@Component({ tag: Tags.Nameplate })
export class Nameplate extends BaseComponent<Attributes, Model> implements OnStart {
	private billboard?: NameplateBillboard;

	onStart() {
		const billboard = new NameplateBillboard(this.instance);
		billboard.set(this.attributes.DisplayName, this.attributes.Title);
		this.billboard = billboard;
		this.onAttributeChanged("DisplayName", (name) => billboard.set(name, this.attributes.Title));
		this.onAttributeChanged("Title", (title) => billboard.set(this.attributes.DisplayName, title));
	}

	override destroy() {
		this.billboard?.destroy();
		super.destroy();
	}
}
