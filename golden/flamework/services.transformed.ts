// Dependency injection, lifecycle events and decorators.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
import { Controller, Modding, OnInit, OnStart, OnTick, Optional, Service } from "@flamework/core";
interface Store {
    get(key: string): string;
}
/** @metadata flamework:parameters flamework:parameter_names flamework:return_type flamework:parameter_guards flamework:return_guard */
const Watched = Modding.createDecorator<[
    label: string,
    times?: number
]>("Method", () => { });
/** @metadata flamework:type flamework:guard */
const Field = Modding.createMetaDecorator("Property");
export class Data implements OnInit {
    onInit() { }
    static {
        // (Flamework) Data metadata
        Reflect["defineMetadata"](Data, "identifier", "services@Data");
        Reflect["defineMetadata"](Data, "flamework:implements", ["$:flamework@OnInit"]);
    }
}
// (Flamework) Data decorators
Reflect["decorate"](Data, "$:flamework@Service", Service, []);
export class Shop implements OnStart, OnTick {
    private count = 0;
    title = "shop";
    static limit: number = 5;
    constructor(private readonly data: Data, private readonly store: Store, private name: string) { }
    onStart() {
        print(this.data, this.store, this.name, this.title);
    }
    onTick(dt: number) {
        this.count += dt;
    }
    sell(item: string, count: number): boolean {
        return item !== "" && count > this.count;
    }
    static {
        // (Flamework) Shop metadata
        Reflect["defineMetadata"](Shop, "identifier", "services@Shop");
        Reflect["defineMetadata"](Shop, "flamework:parameters", [
            "services@Data",
            "services@Store",
            "$p:string"
        ]);
        Reflect["defineMetadata"](Shop, "flamework:implements", ["$:flamework@OnStart", "$:flamework@OnTick"]);
        // (Flamework) Shop.title metadata
        Reflect["defineMetadata"](Shop, "flamework:type", "$p:string", "title");
        Reflect["defineMetadata"](Shop, "flamework:guard", t["string"], "title");
        // (Flamework) Shop.limit metadata
        Reflect["defineMetadata"](Shop, "flamework:type", "$p:number", "limit");
        Reflect["defineMetadata"](Shop, "flamework:guard", t["number"], "limit");
        // (Flamework) Shop.sell metadata
        Reflect["defineMetadata"](Shop, "flamework:return_type", "$p:boolean", "sell");
        Reflect["defineMetadata"](Shop, "flamework:return_guard", t["boolean"], "sell");
        Reflect["defineMetadata"](Shop, "flamework:parameters", [
            "$p:string",
            "$p:number"
        ], "sell");
        Reflect["defineMetadata"](Shop, "flamework:parameter_names", [
            "item",
            "count"
        ], "sell");
        Reflect["defineMetadata"](Shop, "flamework:parameter_guards", [
            t["string"],
            t["number"]
        ], "sell");
    }
}
// (Flamework) Shop decorators
Reflect["decorate"](Shop, "$:flamework@Service", Service, [
    { loadOrder: 2 }
]);
// (Flamework) Shop.title decorators
Reflect["decorate"](Shop, "services@Field", Field, [], "title", false);
// (Flamework) Shop.limit decorators
Reflect["decorate"](Shop, "services@Field", Field, [], "limit", true);
// (Flamework) Shop.sell decorators
Reflect["decorate"](Shop, "services@Watched", Watched, [
    "sell", 3
], "sell", false);
export class View {
    static {
        // (Flamework) View metadata
        Reflect["defineMetadata"](View, "identifier", "services@View");
    }
}
// (Flamework) View decorators
Reflect["decorate"](View, "$:flamework@Optional", Optional, []);
Reflect["decorate"](View, "$:flamework@Controller", Controller, []);
/** @metadata reflect identifier */
export class Plain {
    static {
        // (Flamework) Plain metadata
        Reflect["defineMetadata"](Plain, "identifier", "services@Plain");
    }
}
export class Untouched {
}
