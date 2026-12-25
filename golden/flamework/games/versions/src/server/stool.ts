import { BaseComponent, Component } from "@flamework/components";
import { OnStart } from "@flamework/core";
import { Mood } from "shared/moods";
import { under } from "./lids";

// The types of `@flamework/components` name the project's own `@rbxts/t`, and the guards here are the other's.
@Component({ tag: "Stool" })
export class Stool extends BaseComponent<{ Mood: Mood; Height?: number }, Part> implements OnStart {
	onStart() {
		print(under(this.instance, { mood: this.attributes.Mood, weight: 1 }).open());
	}
}
