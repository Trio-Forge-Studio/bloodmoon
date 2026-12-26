// Records and maps whose keys are brands: a guard looks at the keys as at the text or number they are.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "text">): unknown;
type UserId = string & {
    readonly brand: 1;
};
type Slot = number & {
    readonly slot: 1;
};
type ItemId = string & {
    readonly item: 1;
};
type Tagged = string & {
    readonly _nominal_Tagged: unique symbol;
};
interface Data {
    coins: number;
    scores: Record<UserId, number>;
    names?: Record<Slot, string>;
}
interface Sheet {
    title: string;
    [id: UserId]: string;
}
interface Slots {
    size: number;
    [slot: Slot]: number;
}
export const byText = guard<Record<UserId, number>>(t["map"](t["string"], t["number"]) as never);
export const byNumber = guard<Record<Slot, number>>(t["map"](t["number"], t["number"]) as never);
export const mapped = guard<{
    [K in UserId]: number;
}>(t["map"](t["string"], t["number"]) as never);
export const mappedNumber = guard<{
    [K in Slot]?: string;
}>(t["map"](t["number"], t["optional"](t["string"])) as never);
export const signature = guard<{
    [id: UserId]: boolean;
}>(t["map"](t["string"], t["boolean"]) as never);
export const inside = guard<Data>(t["interface"]({
    "coins": t["number"],
    "scores": t["map"](t["string"], t["number"]),
    "names": t["optional"](t["map"](t["number"], t["string"]))
}) as never);
export const beside = guard<Sheet>(t["intersection"](t["interface"]({
    "title": t["string"]
}), t["map"](t["string"], t["string"])) as never);
export const besideNumber = guard<Slots>(t["intersection"](t["interface"]({
    "size": t["number"]
}), t["map"](t["number"], t["number"])) as never);
export const met = guard<{
    a: number;
} & Record<UserId, number>>(t["intersection"](t["interface"]({
    "a": t["number"]
}), t["map"](t["string"], t["number"])) as never);
export const map = guard<Map<UserId, number>>(t["map"](t["string"], t["number"]) as never);
export const mapNumber = guard<ReadonlyMap<Slot, UserId>>(t["map"](t["number"], t["string"]) as never);
export const set = guard<Set<UserId>>(t["set"](t["string"]) as never);
export const setNumber = guard<Set<Slot>>(t["set"](t["number"]) as never);
export const partial = guard<Partial<Record<UserId, number>>>(t["map"](t["string"], t["optional"](t["number"])) as never);
export const partialNumber = guard<Partial<Record<Slot, number>>>(t["map"](t["number"], t["optional"](t["number"])) as never);
export const readonly = guard<Readonly<Record<UserId, number>>>(t["map"](t["string"], t["number"]) as never);
export const both = guard<Readonly<Partial<Record<UserId, number>>>>(t["map"](t["string"], t["optional"](t["number"])) as never);
export const partialData = guard<Partial<Data>>(t["interface"]({
    "coins": t["optional"](t["number"]),
    "scores": t["optional"](t["map"](t["string"], t["number"])),
    "names": t["optional"](t["map"](t["number"], t["string"]))
}) as never);
export const readonlySheet = guard<Readonly<Sheet>>(t["intersection"](t["interface"]({
    "title": t["string"]
}), t["map"](t["string"], t["string"])) as never);
export const orAll = guard<Record<UserId | "all", number>>(t["intersection"](t["interface"]({
    "all": t["number"]
}), t["map"](t["string"], t["number"])) as never);
export const orNone = guard<Record<Slot | 0, number>>(t["intersection"](t["interface"]({
    "0": t["number"]
}), t["map"](t["number"], t["number"])) as never);
export const inner = guard<Record<UserId, Record<ItemId, number>>>(t["map"](t["string"], t["map"](t["string"], t["number"])) as never);
export const innerNumber = guard<Record<UserId, Record<Slot, {
    count: number;
}>>>(t["map"](t["string"], t["map"](t["number"], t["interface"]({
    "count": t["number"]
}))) as never);
export const list = guard<Array<Record<UserId, number>>>(t["array"](t["map"](t["string"], t["number"])) as never);
export const listInside = guard<Record<UserId, Array<Record<Slot, ItemId>>>>(t["map"](t["string"], t["array"](t["map"](t["number"], t["string"]))) as never);
export const optional = guard<Record<UserId, number> | undefined>(t["optional"](t["map"](t["string"], t["number"])) as never);
export const nominal = guard<Record<Tagged, number>>(t["map"](t["string"], t["number"]) as never);
export const picked = guard<Pick<Data, "scores">>(t["interface"]({
    "scores": t["map"](t["string"], t["number"])
}) as never);
export const without = guard<Omit<Data, "scores">>(t["interface"]({
    "coins": t["number"],
    "names": t["optional"](t["map"](t["number"], t["string"]))
}) as never);
export const text = id<Record<UserId, number>>("Record<UserId, number>" as never);
