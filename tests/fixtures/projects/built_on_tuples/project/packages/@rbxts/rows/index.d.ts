// One expression has each of these types, and nothing else asks what it is built on.
interface Row extends LuaTuple<[number, string]> {}
interface Two extends LuaTuple<[number, string]> {}
interface Further extends Two {}
interface Pair<T> extends LuaTuple<[T, T]> {}
interface Told extends LuaTuple<[boolean, string]> {}
interface Called extends LuaTuple<[number, number]> {}
interface Names extends ReadonlyArray<string> {}
interface Longer extends Names {}
interface Bag extends ReadonlyMap<string, number> {}
interface Chosen extends LuaTuple<[number, string]> {}
export declare function row(): Row;
export declare function further(): Further;
export declare function pair<T>(value: T): Pair<T>;
export declare const reader: { tell(): Told };
export declare function call(back: () => Called): void;
export declare function names(): Longer;
export declare function bag(): Bag;
export declare function choose<T extends () => Chosen>(from: T): ReturnType<T>;
export declare function chosen(): Chosen;
// No expression has one of these. Each is asked for at one place.
interface Asked extends LuaTuple<[number, string]> {}
interface Gone extends LuaTuple<[number, string]> {}
interface Given extends LuaTuple<[number, string]> {}
