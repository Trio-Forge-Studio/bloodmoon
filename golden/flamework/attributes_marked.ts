// Attributes whose types are marked by a unique symbol, as the interface `Boolean` is.
import { BaseComponent, Component } from "@flamework/components";

interface Attributes {
	Open: Boolean;
	Label?: string;
	Locked?: Boolean;
}

@Component({ tag: "Door", defaults: { Open: false } })
export class Door extends BaseComponent<Attributes, BasePart> {}
