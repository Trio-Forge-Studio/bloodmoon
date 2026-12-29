// Attributes whose types are marked by a unique symbol, as the interface `Boolean` is.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
interface Mark {
    (target: defined, key?: string, descriptor?: defined): never;
    _flamework_Decorator: never;
}
interface Given {
    _flamework_Parameters: never;
}
interface Settings {
    tag?: string;
    defaults?: object;
    attributes?: {
        [name: string]: unknown;
    };
    instanceGuard?: unknown;
}
/** @metadata intrinsic-component-decorator injectable */
declare const Component: ((settings?: Settings, more?: number) => Mark) & Given;
declare class BaseComponent<A = {}, I extends Instance = Instance> {
    /** @metadata intrinsic-component-attributes */
    attributes: A;
    /** @metadata intrinsic-component-instance */
    instance: I;
}
interface Attributes {
    Open: Boolean;
    Label?: string;
    Locked?: Boolean;
}
class Door extends BaseComponent<Attributes, BasePart> {
    static {
        // (Flamework) Door metadata
        Reflect["defineMetadata"](Door, "identifier", "attributes_marked@Door");
    }
}
// (Flamework) Door decorators
Reflect["decorate"](Door, "attributes_marked@Component", Component, [
    { tag: "Door", defaults: { Open: false }, "attributes": {
            "Open": t["interface"]({}),
            "Label": t["optional"](t["string"]),
            "Locked": t["optional"](t["interface"]({}))
        }, "instanceGuard": t["instanceIsA"]("BasePart") }
]);
