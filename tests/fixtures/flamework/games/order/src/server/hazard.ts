import { BaseComponent, Component } from "@flamework/components";
import { Flamework } from "@flamework/core";
import { Damage } from "shared/outcomes";

// Flamework asks for the type of every decorator before this file is checked, so "physical" comes
// before "fire".
export const hot = "fire";

@Component({ tag: "Hazard", defaults: { Kind: "physical" } })
export class Hazard extends BaseComponent<{ Kind: Damage }, Part> {}

export const isDamage = Flamework.createGuard<Damage>();
