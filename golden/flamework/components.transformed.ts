// Components: attributes, instance guards and attribute writes.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
import { SYMBOL_ATTRIBUTE_SETTER as SYMBOL_ATTRIBUTE_SETTER } from "@flamework/components/out/baseComponent";
import { OnStart } from "@flamework/core";
import { BaseComponent, Component, Components } from "@flamework/components";
interface Attributes {
    health: number;
    team?: string;
}
export class Enemy extends BaseComponent<Attributes, Model & {
    Head: Part;
}> implements OnStart {
    onStart() {
        this[SYMBOL_ATTRIBUTE_SETTER]("health", 10);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + 5);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + 1, true);
        print(this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health - 1, true));
        this[SYMBOL_ATTRIBUTE_SETTER]("team", "red");
        this[SYMBOL_ATTRIBUTE_SETTER]("team", undefined);
    }
    static {
        // (Flamework) Enemy metadata
        Reflect["defineMetadata"](Enemy, "identifier", "components@Enemy");
        Reflect["defineMetadata"](Enemy, "flamework:implements", ["$:flamework@OnStart"]);
    }
}
// (Flamework) Enemy decorators
Reflect["decorate"](Enemy, "$c:components@Component", Component, [
    { tag: "Enemy", defaults: { health: 100 }, "attributes": {
            "health": t["number"],
            "team": t["optional"](t["string"])
        }, "instanceGuard": t["intersection"](t["instanceIsA"]("Model"), t["children"]({
            "Head": t["instanceIsA"]("Part")
        })) }
]);
export class Boss extends Enemy {
    static {
        // (Flamework) Boss metadata
        Reflect["defineMetadata"](Boss, "identifier", "components@Boss");
    }
}
// (Flamework) Boss decorators
Reflect["decorate"](Boss, "$c:components@Component", Component, [
    {
        "attributes": {}
    }
]);
export function find(components: Components, instance: Instance) {
    return components.getComponent<Enemy>(instance, "components@Enemy" as never);
}
