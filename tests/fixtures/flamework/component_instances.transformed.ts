// The guards of instances that `@Component` adds.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
interface Mark {
    (target: defined): never;
    _flamework_Decorator: never;
}
/** @metadata intrinsic-component-decorator */
declare const Component: ((settings?: object) => Mark) & {
    _flamework_Parameters: never;
};
declare class BaseComponent<A = {}, I extends Instance = Instance> {
    /** @metadata intrinsic-component-attributes */
    attributes: A;
    /** @metadata intrinsic-component-instance */
    instance: I;
}
class Any extends BaseComponent {
    static {
        // (Flamework) Any metadata
        Reflect["defineMetadata"](Any, "identifier", "component_instances@Any");
    }
}
// (Flamework) Any decorators
Reflect["decorate"](Any, "component_instances@Component", Component, [
    {
        "attributes": {}
    }
]);
class Middle<I extends BasePart> extends BaseComponent<{}, I> {
}
class Leaf extends Middle<BasePart> {
    static {
        // (Flamework) Leaf metadata
        Reflect["defineMetadata"](Leaf, "identifier", "component_instances@Leaf");
    }
}
// (Flamework) Leaf decorators
Reflect["decorate"](Leaf, "component_instances@Component", Component, [
    {
        "attributes": {}
    }
]);
class PartOnly extends BaseComponent<{}, Part> {
    static {
        // (Flamework) PartOnly metadata
        Reflect["defineMetadata"](PartOnly, "identifier", "component_instances@PartOnly");
    }
}
// (Flamework) PartOnly decorators
Reflect["decorate"](PartOnly, "component_instances@Component", Component, [
    {
        "attributes": {},
        "instanceGuard": t["instanceIsA"]("Part")
    }
]);
class Guarded extends BaseComponent<{}, Part> {
    static {
        // (Flamework) Guarded metadata
        Reflect["defineMetadata"](Guarded, "identifier", "component_instances@Guarded");
    }
}
// (Flamework) Guarded decorators
Reflect["decorate"](Guarded, "component_instances@Component", Component, [
    { instanceGuard: 1, "attributes": {} }
]);
class WithChild extends BaseComponent<{}, Part & {
    Head: Part;
}> {
    static {
        // (Flamework) WithChild metadata
        Reflect["defineMetadata"](WithChild, "identifier", "component_instances@WithChild");
    }
}
// (Flamework) WithChild decorators
Reflect["decorate"](WithChild, "component_instances@Component", Component, [
    {
        "attributes": {},
        "instanceGuard": t["intersection"](t["instanceIsA"]("Part"), t["children"]({
            "Head": t["instanceIsA"]("Part")
        }))
    }
]);
class Below extends PartOnly {
    static {
        // (Flamework) Below metadata
        Reflect["defineMetadata"](Below, "identifier", "component_instances@Below");
    }
}
// (Flamework) Below decorators
Reflect["decorate"](Below, "component_instances@Component", Component, [
    {
        "attributes": {}
    }
]);
