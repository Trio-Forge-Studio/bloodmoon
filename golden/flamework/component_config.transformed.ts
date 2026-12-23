// What `@Component` is given, declared here as its library does.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
interface Mark {
    (target: defined, key?: string, descriptor?: defined): never;
    _flamework_Decorator: never;
}
interface Given {
    _flamework_Parameters: never;
}
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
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
declare class BaseComponent<A = {}, I extends object = object> {
    /** @metadata intrinsic-component-attributes */
    attributes: A;
    /** @metadata intrinsic-component-instance */
    instance: I;
}
declare const check: (value: unknown) => boolean;
const tag = "Tag";
interface Attributes {
    health: number;
    team?: "red" | "blue";
    "with space": string;
}
interface MoreAttributes extends Attributes {
    speed: number;
    extra: unknown;
}
class Enemy extends BaseComponent<Attributes> {
    static {
        // (Flamework) Enemy metadata
        Reflect["defineMetadata"](Enemy, "identifier", "component_config@Enemy");
    }
}
// (Flamework) Enemy decorators
Reflect["decorate"](Enemy, "component_config@Component", Component, [
    { tag: "Enemy", defaults: { health: 100 }, "attributes": {
            "health": t["number"],
            "team": t["optional"](t["literal"]("red", "blue")),
            "with space": t["string"]
        } }
]);
class Boss extends Enemy {
    static {
        // (Flamework) Boss metadata
        Reflect["defineMetadata"](Boss, "identifier", "component_config@Boss");
    }
}
// (Flamework) Boss decorators
Reflect["decorate"](Boss, "component_config@Component", Component, [
    {
        "attributes": {}
    }
]);
class Checked extends BaseComponent<MoreAttributes> {
    static {
        // (Flamework) Checked metadata
        Reflect["defineMetadata"](Checked, "identifier", "component_config@Checked");
    }
}
// (Flamework) Checked decorators
Reflect["decorate"](Checked, "component_config@Component", Component, [
    { tag, attributes: { health: check, speed: check, "extra": t["union"](t["any"], t["none"]), "team": t["optional"](t["literal"]("red", "blue")), "with space": t["string"] } }
]);
class Quoted extends BaseComponent {
    static {
        // (Flamework) Quoted metadata
        Reflect["defineMetadata"](Quoted, "identifier", "component_config@Quoted");
    }
}
// (Flamework) Quoted decorators
Reflect["decorate"](Quoted, "component_config@Component", Component, [
    { ...{ tag: id<Enemy>("component_config@Enemy" as never) }, "attributes": {} }
]);
class Middle<A extends Attributes, I extends object> extends BaseComponent<A, I> {
}
class Leaf extends Middle<MoreAttributes, object> {
    static {
        // (Flamework) Leaf metadata
        Reflect["defineMetadata"](Leaf, "identifier", "component_config@Leaf");
    }
}
// (Flamework) Leaf decorators
Reflect["decorate"](Leaf, "component_config@Component", Component, [
    {
        "attributes": {
            "speed": t["number"],
            "extra": t["union"](t["any"], t["none"])
        }
    }
]);
class Alone {
    static {
        // (Flamework) Alone metadata
        Reflect["defineMetadata"](Alone, "identifier", "component_config@Alone");
    }
}
// (Flamework) Alone decorators
Reflect["decorate"](Alone, "component_config@Component", Component, [
    {}
]);
class Own {
    /** @metadata intrinsic-component-attributes */
    attributes = { size: 1 };
    /** @metadata intrinsic-component-instance */
    instance = 1;
    static {
        // (Flamework) Own metadata
        Reflect["defineMetadata"](Own, "identifier", "component_config@Own");
    }
}
// (Flamework) Own decorators
Reflect["decorate"](Own, "component_config@Component", Component, [
    { tag: "x", "attributes": {
            "size": t["number"]
        } }
]);
interface Shape {
    head: string;
}
class Shaped extends BaseComponent<{}, Shape> {
    static {
        // (Flamework) Shaped metadata
        Reflect["defineMetadata"](Shaped, "identifier", "component_config@Shaped");
    }
}
// (Flamework) Shaped decorators
Reflect["decorate"](Shaped, "component_config@Component", Component, [
    {
        "attributes": {},
        "instanceGuard": t["interface"]({
            "head": t["string"]
        })
    }
]);
class Guarded extends BaseComponent<{}, Shape> {
    static {
        // (Flamework) Guarded metadata
        Reflect["defineMetadata"](Guarded, "identifier", "component_config@Guarded");
    }
}
// (Flamework) Guarded decorators
Reflect["decorate"](Guarded, "component_config@Component", Component, [
    { instanceGuard: check, "attributes": {} }
]);
class Below extends Shaped {
    static {
        // (Flamework) Below metadata
        Reflect["defineMetadata"](Below, "identifier", "component_config@Below");
    }
}
// (Flamework) Below decorators
Reflect["decorate"](Below, "component_config@Component", Component, [
    {
        "attributes": {}
    }
]);
