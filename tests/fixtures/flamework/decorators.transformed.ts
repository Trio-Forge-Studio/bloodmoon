// Flamework's decorators, declared here as its library does.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
interface Mark {
    (target: defined, key?: string, descriptor?: defined): never;
    _flamework_Decorator: never;
}
/** What the transformer's calls are checked against. */
interface Given {
    _flamework_Parameters: never;
}
/**
 * Registers a class.
 * @metadata flamework:implements flamework:parameters injectable
 */
declare const Service: ((options?: {
    order: number;
    id?: string;
}) => Mark) & Given;
declare const Plain: Mark & Given;
/** @metadata flamework:return_type flamework:parameters flamework:parameter_names */
declare const Method: ((...names: string[]) => Mark) & Given;
/** @metadata flamework:type flamework:guard */
declare const Field: (() => Mark) & Given;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
interface Names {
    first: string;
}
interface Starts {
    start(): void;
}
interface Stops<T> {
    stop(value: T): void;
}
/** Sells. */
export class Shop implements Starts, Stops<string> {
    /** How much. */
    public price = 3;
    constructor(private bank: Bank, count: number, names?: string) {
        print(bank, count, names);
    }
    public start() { }
    public static make(shop: Shop, { first }: Names, count = 2): Shop {
        print(first, count);
        return shop;
    }
    public stop(value: string) {
        print(value, id<Shop>("decorators@Shop" as never));
    }
    static {
        // (Flamework) Shop metadata
        Reflect["defineMetadata"](Shop, "identifier", "decorators@Shop");
        Reflect["defineMetadata"](Shop, "flamework:parameters", [
            "decorators@Bank",
            "$p:number",
            "$p:string"
        ]);
        Reflect["defineMetadata"](Shop, "flamework:implements", ["decorators@Starts", "decorators@Stops"]);
        // (Flamework) Shop.price metadata
        Reflect["defineMetadata"](Shop, "flamework:type", "$p:number", "price");
        Reflect["defineMetadata"](Shop, "flamework:guard", t["number"], "price");
        // (Flamework) Shop.start metadata
        Reflect["defineMetadata"](Shop, "flamework:return_type", "$p:void", "start");
        // (Flamework) Shop.make metadata
        Reflect["defineMetadata"](Shop, "flamework:return_type", "decorators@Shop", "make");
        Reflect["defineMetadata"](Shop, "flamework:parameters", [
            "decorators@Shop",
            "decorators@Names",
            "$p:number"
        ], "make");
        Reflect["defineMetadata"](Shop, "flamework:parameter_names", [
            "shop",
            "_binding_",
            "count"
        ], "make");
    }
} // After.
// (Flamework) Shop decorators
Reflect["decorate"](Shop, "decorators@Service", Service, [
    { order: 1, id: id<Starts>("decorators@Starts" as never) }
]);
// (Flamework) Shop.price decorators
Reflect["decorate"](Shop, "decorators@Field", Field, [], "price", false);
// (Flamework) Shop.start decorators
Reflect["decorate"](Shop, "decorators@Method", Method, [
    "a", "b"
], "start", false);
// (Flamework) Shop.make decorators
Reflect["decorate"](Shop, "decorators@Plain", Plain, [], "make", true);
Reflect["decorate"](Shop, "decorators@Method", Method, [], "make", true);
// Another.
class Bank {
    static {
        // (Flamework) Bank metadata
        Reflect["defineMetadata"](Bank, "identifier", "decorators@Bank");
    }
}
// (Flamework) Bank decorators
Reflect["decorate"](Bank, "decorators@Service", Service, []);
Reflect["decorate"](Bank, "decorators@Plain", Plain, []);
function inside() {
    class Inner {
        public size = 1;
        static {
            // (Flamework) Inner metadata
            Reflect["defineMetadata"](Inner, "identifier", "decorators@inside.Inner");
        }
    }
    // (Flamework) Inner decorators
    Reflect["decorate"](Inner, "decorators@Plain", Plain, []);
    return new Inner().size;
}
class Partly {
    public name = "a";
    public other?: number;
    static {
        // (Flamework) Partly metadata
        Reflect["defineMetadata"](Partly, "identifier", "decorators@Partly");
        // (Flamework) Partly.name metadata
        Reflect["defineMetadata"](Partly, "flamework:type", "$p:string", "name");
        Reflect["defineMetadata"](Partly, "flamework:guard", t["string"], "name");
    }
}
// (Flamework) Partly.name decorators
Reflect["decorate"](Partly, "decorators@Field", Field, [], "name", false);
// (Flamework) Partly.other decorators
Reflect["decorate"](Partly, "decorators@Plain", Plain, [], "other", false);
print(inside(), new Partly().name);
