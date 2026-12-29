// Guards of enums with a brand, of what is called with `new`, of `thread` and of services.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
// The brand is not there at run time, so only the enum is checked.
enum Rank {
    Guest,
    Member,
    Owner = 7
}
enum Team {
    Red = "red",
    Blue = "blue"
}
enum Only {
    One
}
type Branded<T> = T & {
    readonly _brand: "branded";
};
export const isRank = guard<Branded<Rank>>(t["unionList"]([
    t["literal"](0),
    t["literal"](1),
    t["literal"](7)
]) as never);
export const isGuest = guard<Branded<Rank.Guest>>(t["literal"](0) as never);
export const isBlue = guard<{
    readonly _brand: "branded";
} & Team.Blue>(t["literal"]("blue") as never);
export const isOnly = guard<Branded<Only>>(t["literal"](0) as never);
export const isMaybeTeam = guard<Branded<Team> | undefined>(t["optional"](t["union"](t["literal"]("red"), t["literal"]("blue"))) as never);
export const isMember = guard<{
    rank: Branded<Rank>;
    teams: Array<Branded<Team>>;
    by: Map<Branded<Rank.Owner>, number>;
}>(t["interface"]({
    "rank": t["unionList"]([
        t["literal"](0),
        t["literal"](1),
        t["literal"](7)
    ]),
    "teams": t["array"](t["union"](t["literal"]("red"), t["literal"]("blue"))),
    "by": t["map"](t["literal"](7), t["number"])
}) as never);
export const isTrue = guard<Branded<true>>(t["literal"](true) as never);
// A function's own properties count, though none of them is checked.
interface Maker {
    new (size: number): string;
}
interface NamedMaker {
    new (size: number): string;
    title: string;
}
interface Makers {
    new (size: number): string;
    [name: string]: unknown;
}
abstract class Base {
}
export const isMaker = guard<Maker>(t["interface"]({}) as never);
export const isNamedMaker = guard<NamedMaker>(t["interface"]({
    "title": t["string"]
}) as never);
export const isMakers = guard<Makers>(t["intersection"](t["interface"]({}), t["map"](t["string"], t["union"](t["any"], t["none"]))) as never);
export const isNew = guard<new () => string>(t["interface"]({}) as never);
export const isAbstractNew = guard<abstract new () => string>(t["interface"]({}) as never);
export const isBase = guard<{
    make: new () => Base;
    maybe?: new () => Base;
}>(t["interface"]({
    "make": t["interface"]({}),
    "maybe": t["optional"](t["interface"]({}))
}) as never);
export const isBoth = guard<Maker & {
    a: number;
}>(t["intersection"](t["interface"]({}), t["interface"]({
    "a": t["number"]
})) as never);
export const isThread = guard<thread>(t["interface"]({}) as never);
export const isWaiting = guard<{
    waiting: thread;
    since?: thread;
    all: Array<thread>;
}>(t["interface"]({
    "waiting": t["interface"]({}),
    "since": t["optional"](t["interface"]({})),
    "all": t["array"](t["interface"]({}))
}) as never);
export const isEither = guard<thread | string>(t["union"](t["string"], t["interface"]({})) as never);
// Services with type parameters of their own.
export const isGame = guard<DataModel>(t["instanceIsA"]("DataModel") as never);
export const isProvider = guard<ServiceProvider>(t["instanceIsA"]("ServiceProvider") as never);
export const isSettings = guard<GenericSettings>(t["instanceIsA"]("GenericSettings") as never);
export const isUser = guard<UserSettings | undefined>(t["optional"](t["instanceIsA"]("UserSettings")) as never);
export const isPages = guard<Pages<number>>(t["instanceIsA"]("Pages") as never);
export const isRemote = guard<RemoteEvent<(a: number) => void>>(t["instanceIsA"]("RemoteEvent") as never);
export const isTyped = guard<ServiceProvider<{
    Players: Players;
}> & {
    Folder: Folder;
}>(t["intersection"](t["instanceIsA"]("ServiceProvider"), t["children"]({
    "Folder": t["instanceIsA"]("Folder")
})) as never);
