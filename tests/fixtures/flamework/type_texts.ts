// The names of types, as TypeScript prints them.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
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
type Box<T> = { value: T };
type Pair<A, B = A> = [A, B];
enum Team {
	Red,
	Blue,
}
const enum Mode {
	On = "on",
	Off = "off",
}
class Shop<T> {
	constructor(public item: T) {}
}

// What may be nothing.
print(gives<(userId: number) => PlayerData | undefined>(), gives<() => string | undefined>());
print(text<Both>(), text<Both | string>(), text<number | undefined | string>(), text<undefined | boolean>());

// Unions.
print(text<"a" | "b">(), text<string | number>(), text<Names>(), text<Names | "z">(), text<1 | 2 | "three">());
print(text<Team>(), text<Team.Red>(), text<Team.Red | number>(), text<Mode>(), text<Mode.On>(), text<true | 1>());
print(text<Enum.Material>(), text<Enum.Material.Air | Enum.Material.Wood>());
print(text<(string | number)[]>(), text<(() => void) | string>(), text<(new () => Shop<string>) | undefined>());

// Object types.
print(text<{ ok: boolean; why?: string }>(), text<{ readonly at: Vector3; "two words": number; 1: string }>(), text<{}>());
print(text<{ [key: string]: number }>(), text<{ [index: number]: string; readonly size: number }>());
print(text<{ go(by: number, fast?: boolean): void; readonly stop: () => void }>(), text<{ inner: { deep: PlayerData[] } }>());
print(text<PlayerData & { more: 1 }>(), text<string & { _brand: "id" }>());

// Tuples, functions and aliases with arguments.
print(text<[boolean, string]>(), text<[first: number, second?: string, ...rest: boolean[]]>(), text<readonly [1, "2"]>());
print(text<Pair<number>>(), text<Pair<string, Names>>(), text<Box<PlayerData>>(), text<Box<Box<number>>>());
print(text<(a: string, ...rest: number[]) => LuaTuple<[number, string]>>(), text<<T extends string>(value: T) => T>());
print(text<(value: unknown) => value is string>(), text<abstract new (at: number) => object>());

// Mapped, conditional and others.
print(text<Partial<PlayerData>>(), text<Record<"a" | "b", number>>(), text<Record<string, Names>>(), text<Omit<PlayerData, "tag">>());
print(text<{ [K in "a" | "b"]: K }>(), text<keyof PlayerData>(), text<PlayerData["tag"]>(), text<NonNullable<Both>>());
print(text<`id_${string}`>(), text<`${Names}_${number}`>(), text<Uppercase<string>>(), text<symbol>(), text<never>(), text<null>());
print(text<Shop<number>>(), text<typeof Shop>(), text<Map<string, Set<Names>>>(), text<ReadonlyArray<string>>(), text<Promise<void>>());
print(text<'"'>(), text<"'">(), text<"back\\slash">(), text<"é">(), text<-1.5>(), text<1e21>());

const made = { one: 1, two: "2", nested: { three: true }, call: (a: number) => a, list: [1, "a"] };
print(text<typeof made>(), text<typeof made.nested>(), text<typeof made.list>(), text<typeof print>());

// Long ones are cut.
print(text<"aaaaaaaaaaaaaaaaaaaaaaaaa" | "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" | "cccccccccccccccccccccccccccccc" | "dddddddddddddddddddddddd" | "eeeeeeeeeeeeeeeeeeeeeeee" | "fffffffffffffffffff" | "ggggggggggg">());
print(text<{ alpha: PlayerData; beta: PlayerData; gamma: PlayerData; delta: PlayerData; epsilon: PlayerData; zeta: PlayerData; eta: PlayerData; theta: PlayerData; iota: PlayerData; kappa: PlayerData }>());

function within<T extends PlayerData, K extends keyof T>(value: T, key: K) {
	print(value, key, text<T>(), text<K>(), text<T[K]>(), text<Partial<T>>(), text<T | undefined>(), text<T extends string ? 1 : 2>());
}
within({ coins: 1 }, "coins");
