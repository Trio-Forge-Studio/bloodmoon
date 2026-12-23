// Writes to a component's attributes, which its library must hear of.
import { SYMBOL_ATTRIBUTE_SETTER as SYMBOL_ATTRIBUTE_SETTER } from "@flamework/components/out/baseComponent";
declare class BaseComponent<A = {}, I extends Instance = Instance> {
    /** @metadata intrinsic-component-attributes */
    attributes: A;
    /** @metadata intrinsic-component-instance */
    instance: I;
    [setter: symbol]: (key: unknown, value: unknown, postfix?: boolean) => never;
}
interface Attributes {
    health: number;
    team?: string;
    on: boolean;
}
class Enemy extends BaseComponent<Attributes> {
    public other = { health: 1 };
    public act(more: Enemy, yes: boolean) {
        this[SYMBOL_ATTRIBUTE_SETTER]("health", 10);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + 5);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health - (2 - 1));
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health * (2 + 1));
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health * 2 * 3);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health / (2 * 3));
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + 2 * 3);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health ** 2);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + (yes ? 1 : 2));
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health | 1 + 2);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health % -1);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + (1));
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health << (2 as number));
        this[SYMBOL_ATTRIBUTE_SETTER]("on", this.attributes.on || yes && !yes);
        this[SYMBOL_ATTRIBUTE_SETTER]("on", this.attributes.on && (yes || !yes));
        this[SYMBOL_ATTRIBUTE_SETTER]("team", this.attributes.team ?? (yes ? "a" : "b"));
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + 1, true);
        this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + 1);
        print(this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health - 1, true), -this.attributes.health, this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health - 1));
        this[SYMBOL_ATTRIBUTE_SETTER]("team", "red");
        more[SYMBOL_ATTRIBUTE_SETTER]("health", more.attributes.health = 3);
        this.other.health = 4;
        this.other.health++;
        (this.attributes.health) = 5;
        if ((this[SYMBOL_ATTRIBUTE_SETTER]("on", yes)))
            print((this[SYMBOL_ATTRIBUTE_SETTER]("health", this.attributes.health + 1)) + 1);
    }
}
new Enemy().act(new Enemy(), true);
