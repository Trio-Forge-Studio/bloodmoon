// Attributes whose types are marked by a unique symbol, as the interface `Boolean` is.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
import { BaseComponent, Component } from "@flamework/components";
interface Attributes {
    Open: Boolean;
    Label?: string;
    Locked?: Boolean;
}
export class Door extends BaseComponent<Attributes, BasePart> {
    static {
        // (Flamework) Door metadata
        Reflect["defineMetadata"](Door, "identifier", "attributes_marked@Door");
    }
}
// (Flamework) Door decorators
Reflect["decorate"](Door, "$c:components@Component", Component, [
    { tag: "Door", defaults: { Open: false }, "attributes": {
            "Open": t["interface"]({}),
            "Label": t["optional"](t["string"]),
            "Locked": t["optional"](t["interface"]({}))
        }, "instanceGuard": t["instanceIsA"]("BasePart") }
]);
