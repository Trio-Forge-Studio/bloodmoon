// The names of types, as TypeScript prints them.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function text<T>(meta?: Generic<T, "text">): string;
/** @metadata macro */
declare function gives<T extends Callback>(meta?: Generic<ReturnType<T>, "text">): string;
interface PlayerData {
    coins: number;
    tag?: string;
}
type Both = PlayerData | undefined;
type Names = "x" | "y";
type Box<T> = {
    value: T;
};
type Pair<A, B = A> = [
    A,
    B
];
enum Team {
    Red,
    Blue
}
const enum Mode {
    On = "on",
    Off = "off"
}
class Shop<T> {
    constructor(public item: T) { }
}
// What may be nothing.
print(gives<(userId: number) => PlayerData | undefined>("PlayerData | undefined" as never), gives<() => string | undefined>("string | undefined" as never));
print(text<Both>("Both" as never), text<Both | string>("string | Both" as never), text<number | undefined | string>("string | number | undefined" as never), text<undefined | boolean>("boolean | undefined" as never));
// Unions.
print(text<"a" | "b">("\"a\" | \"b\"" as never), text<string | number>("string | number" as never), text<Names>("Names" as never), text<Names | "z">("\"z\" | Names" as never), text<1 | 2 | "three">("\"three\" | 1 | 2" as never));
print(text<Team>("Team" as never), text<Team.Red>("Team.Red" as never), text<Team.Red | number>("number" as never), text<Mode>("Mode" as never), text<Mode.On>("Mode.On" as never), text<true | 1>("1 | true" as never));
print(text<Enum.Material>("Material" as never), text<Enum.Material.Air | Enum.Material.Wood>("Air | Wood" as never));
print(text<(string | number)[]>("(string | number)[]" as never), text<(() => void) | string>("string | (() => void)" as never), text<(new () => Shop<string>) | undefined>("(new () => Shop<string>) | undefined" as never));
// Object types.
print(text<{
    ok: boolean;
    why?: string;
}>("{ ok: boolean; why?: string | undefined; }" as never), text<{
    readonly at: Vector3;
    "two words": number;
    1: string;
}>("{ readonly at: Vector3; \"two words\": number; 1: string; }" as never), text<{}>("{}" as never));
print(text<{
    [key: string]: number;
}>("{ [key: string]: number; }" as never), text<{
    [index: number]: string;
    readonly size: number;
}>("{ [index: number]: string; readonly size: number; }" as never));
print(text<{
    go(by: number, fast?: boolean): void;
    readonly stop: () => void;
}>("{ go(by: number, fast?: boolean | undefined): void; readonly stop: () => void; }" as never), text<{
    inner: {
        deep: PlayerData[];
    };
}>("{ inner: { deep: PlayerData[]; }; }" as never));
print(text<PlayerData & {
    more: 1;
}>("PlayerData & { more: 1; }" as never), text<string & {
    _brand: "id";
}>("string & { _brand: \"id\"; }" as never));
// Tuples, functions and aliases with arguments.
print(text<[
    boolean,
    string
]>("[boolean, string]" as never), text<[
    first: number,
    second?: string,
    ...rest: boolean[]
]>("[first: number, second?: string | undefined, ...rest: boolean[]]" as never), text<readonly [
    1,
    "2"
]>("readonly [1, \"2\"]" as never));
print(text<Pair<number>>("Pair<number, number>" as never), text<Pair<string, Names>>("Pair<string, Names>" as never), text<Box<PlayerData>>("Box<PlayerData>" as never), text<Box<Box<number>>>("Box<Box<number>>" as never));
print(text<(a: string, ...rest: number[]) => LuaTuple<[
    number,
    string
]>>("(a: string, ...rest: number[]) => LuaTuple<[number, string]>" as never), text<<T extends string>(value: T) => T>("<T extends string>(value: T) => T" as never));
print(text<(value: unknown) => value is string>("(value: unknown) => value is string" as never), text<abstract new (at: number) => object>("abstract new (at: number) => object" as never));
// Mapped, conditional and others.
print(text<Partial<PlayerData>>("Partial<PlayerData>" as never), text<Record<"a" | "b", number>>("Record<\"a\" | \"b\", number>" as never), text<Record<string, Names>>("Record<string, Names>" as never), text<Omit<PlayerData, "tag">>("Omit<PlayerData, \"tag\">" as never));
print(text<{
    [K in "a" | "b"]: K;
}>("{ a: \"a\"; b: \"b\"; }" as never), text<keyof PlayerData>("keyof PlayerData" as never), text<PlayerData["tag"]>("string | undefined" as never), text<NonNullable<Both>>("PlayerData" as never));
print(text<`id_${string}`>("`id_${string}`" as never), text<`${Names}_${number}`>("`x_${number}` | `y_${number}`" as never), text<Uppercase<string>>("Uppercase<string>" as never), text<symbol>("symbol" as never), text<never>("never" as never), text<null>("null" as never));
print(text<Shop<number>>("Shop<number>" as never), text<typeof Shop>("typeof Shop" as never), text<Map<string, Set<Names>>>("Map<string, Set<Names>>" as never), text<ReadonlyArray<string>>("readonly string[]" as never), text<Promise<void>>("Promise<void>" as never));
print(text<'"'>("\"\\\"\"" as never), text<"'">("\"'\"" as never), text<"back\\slash">("\"back\\\\slash\"" as never), text<"é">("\"\u00E9\"" as never), text<-1.5>("-1.5" as never), text<1e21>("1e+21" as never));
const made = { one: 1, two: "2", nested: { three: true }, call: (a: number) => a, list: [1, "a"] };
print(text<typeof made>("{ one: number; two: string; nested: { three: boolean; }; call: (a: number) => number; list: (string | number)[]; }" as never), text<typeof made.nested>("{ three: boolean; }" as never), text<typeof made.list>("(string | number)[]" as never), text<typeof print>("(...params: unknown[]) => void" as never));
// Long ones are cut.
print(text<"aaaaaaaaaaaaaaaaaaaaaaaaa" | "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" | "cccccccccccccccccccccccccccccc" | "dddddddddddddddddddddddd" | "eeeeeeeeeeeeeeeeeeeeeeee" | "fffffffffffffffffff" | "ggggggggggg">("\"aaaaaaaaaaaaaaaaaaaaaaaaa\" | \"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\" | \"cccccccccccccccccccccccccccccc\" | \"dddddddddddddddddddddddd\" | \"eeeeeeeeeeeeeeeeeeeeeeee\" | \"fffffffffffffffffff\" | \"ggggggggggg\"" as never));
print(text<{
    alpha: PlayerData;
    beta: PlayerData;
    gamma: PlayerData;
    delta: PlayerData;
    epsilon: PlayerData;
    zeta: PlayerData;
    eta: PlayerData;
    theta: PlayerData;
    iota: PlayerData;
    kappa: PlayerData;
}>("{ alpha: PlayerData; beta: PlayerData; gamma: PlayerData; delta: PlayerData; epsilon: PlayerData; zeta: PlayerData; eta: PlayerData; theta: PlayerData; iota: PlayerData; kappa: PlayerData; }" as never));
function within<T extends PlayerData, K extends keyof T>(value: T, key: K) {
    print(value, key, text<T>("T" as never), text<K>("K" as never), text<T[K]>("T[K]" as never), text<Partial<T>>("Partial<T>" as never), text<T | undefined>("T | undefined" as never), text<T extends string ? 1 : 2>("T extends string ? 1 : 2" as never));
}
within({ coins: 1 }, "coins");
