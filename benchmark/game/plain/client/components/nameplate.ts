import { TagComponent } from "../../shared/components";
import { NameplateBillboard } from "../effects/nameplate-billboard";

interface Attributes {
	DisplayName?: string;
	Title?: string;
}

export class Nameplate extends TagComponent<Attributes, Model> {
	private readonly billboard: NameplateBillboard;

	constructor(instance: Instance) {
		super(instance as Model);
		this.billboard = new NameplateBillboard(this.instance);
	}

	onStart() {
		this.refresh();
		this.janitor.Add(this.instance.AttributeChanged.Connect(() => this.refresh()));
	}

	override destroy() {
		this.billboard.destroy();
		super.destroy();
	}

	private refresh() {
		this.billboard.set(this.attributes.DisplayName ?? this.instance.Name, this.attributes.Title);
	}
}
