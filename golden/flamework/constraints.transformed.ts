// What the things a decorator is put on must be: `@metadata {@link TYPE constraint}`.
import { Reflect as Reflect } from "@flamework/core";
interface Mark {
    (target: defined, key?: string, descriptor?: defined): never;
    _flamework_Decorator: never;
}
interface Given {
    _flamework_Parameters: never;
}
interface Tagged {
    tag(): string;
}
type Handler = (id: number, name: string) => void;
type Shape = {
    new (...args: never[]): Tagged;
};
/** @metadata {@link Handler constraint} */
declare const OnMessage: (() => Mark) & Given;
/** @metadata {@link Shape constraint} reflect */
declare const NeedsTag: (() => Mark) & Given;
/** @metadata {@link Tagged constraint} */
declare const Loose: (() => Mark) & Given;
declare class Base {
    tag(): string;
}
/** @metadata {@link Base constraint} */
declare const Extends: (() => Mark) & Given;
/** @metadata {@link Callback constraint} */
declare const Anything: (() => Mark) & Given;
export class Player {
    tag() {
        return "player";
    }
    receive(id: number) {
        print(id);
    }
    ignore() { }
    static make = (id: number) => id;
    static {
        // (Flamework) Player metadata
        Reflect["defineMetadata"](Player, "identifier", "constraints@Player");
    }
}
// (Flamework) Player decorators
Reflect["decorate"](Player, "constraints@Loose", Loose, []);
Reflect["decorate"](Player, "constraints@Extends", Extends, []);
Reflect["decorate"](Player, "constraints@NeedsTag", NeedsTag, []);
// (Flamework) Player.receive decorators
Reflect["decorate"](Player, "constraints@OnMessage", OnMessage, [], "receive", false);
// (Flamework) Player.ignore decorators
Reflect["decorate"](Player, "constraints@Anything", Anything, [], "ignore", false);
Reflect["decorate"](Player, "constraints@OnMessage", OnMessage, [], "ignore", false);
// (Flamework) Player.make decorators
Reflect["decorate"](Player, "constraints@Anything", Anything, [], "make", true);
export class Untagged {
    static {
        // (Flamework) Untagged metadata
        Reflect["defineMetadata"](Untagged, "identifier", "constraints@Untagged");
    }
}
// (Flamework) Untagged decorators
Reflect["decorate"](Untagged, "constraints@Loose", Loose, []);
