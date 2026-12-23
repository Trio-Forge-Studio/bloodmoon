type Maybe<T> = { [K in keyof T]?: T[K] };
type Sure<T> = { [K in keyof T]-?: T[K] };
type Fixed<T> = { readonly [K in keyof T]: T[K] };
type Loose<T> = { -readonly [K in keyof T]: T[K] };
type Only<T, K extends keyof T> = { [P in K]: T[P] };
type Dict<K extends string | number, T> = { [P in K]: T };
type Without<T, U> = T extends U ? never : T;
type With<T, U> = T extends U ? T : never;
type Drop<T, K extends keyof T> = Only<T, Without<keyof T, K>>;
type KeysOf<T, U> = { [K in keyof T]-?: T[K] extends U ? K : never }[keyof T];
type Args<F> = F extends (...args: infer P) => unknown ? P : never;
type Result<F> = F extends (...args: never) => infer R ? R : never;
type Item<T> = T extends readonly (infer E)[] ? E : T;
type First<T> = T extends [infer H, ...infer _R] ? H : undefined;
type Rest<T> = T extends [unknown, ...infer R] ? R : [];
type Last<T> = T extends [...infer _R, infer L] ? L : undefined;
type Both<T> = (T extends unknown ? (x: T) => void : never) extends (x: infer I) => void ? I : never;
type Same<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;
type Split<S extends string> = S extends `${infer A}.${infer B}` ? [A, ...Split<B>] : [S];
type Getters<T> = { [K in keyof T as `get_${K & string}`]: () => T[K] };
type Repeat<N extends number, A extends 0[] = []> = A extends { length: N } ? A : Repeat<N, [...A, 0]>;
type Flat<T> = T extends readonly (infer E)[] ? Flat<E> : T;
type Json = string | number | boolean | Json[] | { [key: string]: Json };
type Tree<T> = { value: T; kids?: Tree<T>[] };
interface Part { name: string; size: number; tag?: string; readonly id: number; move(by: number): void }
interface Merged<T> { a: T }
interface Merged<T> { b: T[] }
interface Chain { next(): this; end: number }
interface Longer extends Chain { more: string }
type Pair = [left: number, right?: string];
type Tail = [string, ...number[]];
type Event = { kind: "a"; a: number } | { kind: "b"; b: string };
declare const part: Part;
declare const maybe: Maybe<Part>;
declare const fixed: Fixed<Part>;
declare const loose: Loose<Part>;
declare const merged: Merged<string>;
declare const longer: Longer;
declare const tree: Tree<number>;
declare function get<T, K extends keyof T>(from: T, key: K): T[K];
declare const tail: Tail;
declare const pair: Pair;
declare function lists(...v: [] | [string] | [number, boolean]): void;
// ---
{ const x: Maybe<Part> = {}; print(x.size); }
{ const x: Maybe<Part> = { size: "a" }; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: Maybe<Part> = { other: 1 }; print(x); } // wording: a type written in place, or an alias, is shown in short
{ const x: number = maybe.size; print(x); } // differs: TypeScript points at the variable
{ const x: number | undefined = maybe.size; print(x); }
{ const x: Sure<Part> = { name: "a", size: 1, id: 1, move: () => {} }; print(x); } // differs: TS2741 there
{ const x: string = (part as Sure<Part>).tag; print(x); }
fixed.size = 1; // differs: TypeScript points at the property
loose.id = 1;
part.id = 1; // differs: TypeScript points at the property
{ const x: Only<Part, "size"> = { size: 1 }; print(x.size); }
{ const x: Only<Part, "size"> = { size: 1 }; print(x.name); } // differs: TypeScript points at the part that is wrong
{ const x: Drop<Part, "move" | "id"> = { name: "a", size: 1 }; print(x.tag); }
{ const x: Drop<Part, "move" | "id"> = { name: "a" }; print(x); } // differs: TS2741 there
{ const x: Dict<"a" | "b", number> = { a: 1, b: 2 }; print(x.a); }
{ const x: Dict<"a" | "b", number> = { a: 1 }; print(x.a); } // differs: TS2741 there
{ const x: Dict<string, number> = { a: 1 }; print(x.anything); }
{ const x: Dict<string, number> = { a: "1" }; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: keyof Part = "size"; print(x); }
{ const x: keyof Part = "weight"; print(x); } // differs: TypeScript points at the variable
{ const x: keyof Tail = 0; print(x); }
{ const x: Part["size"] = 1; print(x); }
{ const x: Part["size"] = "a"; print(x); } // differs: TypeScript points at the variable
{ const x: Part["size" | "name"] = "a"; print(x); }
{ const x: Part["size" | "name"] = true; print(x); } // differs: TypeScript points at the variable
{ const x: Part[keyof Part] = 1; print(x); }
{ let x: Part["weight"]; }
{ let x: Pair[2]; } // wording: shown without its alias
{ const x: Pair[1] = undefined; print(x); }
{ const x: Pair[number] = true; print(x); } // differs: TypeScript points at the variable
{ const x: Without<"a" | "b" | "c", "a"> = "b"; print(x); }
{ const x: Without<"a" | "b" | "c", "a"> = "a"; print(x); } // differs: TypeScript points at the variable
{ const x: With<string | number | boolean, string | boolean> = 1; print(x); } // differs: TypeScript points at the variable
{ const x: KeysOf<Part, string> = "name"; print(x); }
{ const x: KeysOf<Part, string> = "size"; print(x); } // differs: TypeScript points at the variable
{ const x: KeysOf<Part, string> = "tag"; print(x); } // differs: TypeScript points at the variable
{ const x: Args<(a: number, b?: string) => void> = [1]; print(x); }
{ const x: Args<(a: number, b?: string) => void> = [1, 2]; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: Args<(...a: number[]) => void> = [1, 2, 3]; print(x); }
{ const x: Result<(a: string) => number> = 1; print(x); }
{ const x: Result<(a: string) => number> = "a"; print(x); } // differs: TypeScript points at the variable
{ const x: Item<string[]> = "a"; print(x); }
{ const x: Item<string[]> = 1; print(x); } // differs: TypeScript points at the variable
{ const x: First<[1, 2]> = 1; print(x); }
{ const x: First<[1, 2]> = 2; print(x); } // differs: TypeScript points at the variable
{ const x: Rest<[1, 2, 3]> = [2, 3]; print(x); }
{ const x: Rest<[1, 2, 3]> = [1, 2]; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: Last<[1, 2, 3]> = 3; print(x); }
{ const x: Last<[1, 2, 3]> = 1; print(x); } // differs: TypeScript points at the variable
{ const x: Both<{ a: number } | { b: string }> = { a: 1, b: "b" }; print(x); }
{ const x: Both<{ a: number } | { b: string }> = { a: 1 }; print(x); } // differs: TypeScript points at the variable
{ const x: Same<{ a: 1 }, { a: 1 }> = true; print(x); }
{ const x: Same<{ a: 1 }, { readonly a: 1 }> = true; print(x); } // differs: TypeScript points at the variable
{ const x: Same<{ a: 1 }, { readonly a: 1 }> = false; print(x); }
{ const x: Same<string | number, number | string> = true; print(x); }
{ const x: Same<string, any> = true; print(x); } // differs: TypeScript points at the variable
{ const x: Split<"a.b.c"> = ["a", "b", "c"]; print(x); }
{ const x: Split<"a.b.c"> = ["a", "b"]; print(x); } // differs: TypeScript points at the variable
{ const x: Getters<{ size: number }> = { get_size: () => 1 }; print(x); }
{ const x: Getters<{ size: number }> = { size: () => 1 }; print(x); } // differs: TS2353 there
{ const x: Getters<{ size: number }> = { get_size: () => "a" }; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: `on_${"a" | "b"}` = "on_a"; print(x); }
{ const x: `on_${"a" | "b"}` = "on_c"; print(x); } // differs: TypeScript points at the variable
{ const x: `v${number}` = "v12"; print(x); }
{ const x: `v${number}` = "vx"; print(x); } // differs: TypeScript points at the variable
{ const x: Uppercase<"ab"> = "AB"; print(x); }
{ const x: Uppercase<"ab"> = "ab"; print(x); } // differs: TypeScript points at the variable
{ const x: Capitalize<"ab"> = "Ab"; print(x); }
{ const x: Uncapitalize<"AB"> = "aB"; print(x); }
{ const x: Repeat<3> = [0, 0, 0]; print(x); }
{ const x: Repeat<3> = [0, 0]; print(x); } // differs: TypeScript points at the variable
{ const x: Repeat<200>["length"] = 200; print(x); }
{ let x: Repeat<-1>; }
{ const x: Flat<number[][][]> = 1; print(x); }
{ const x: Flat<number[][][]> = [1]; print(x); } // differs: TypeScript points at the variable
{ const x: Json = { a: [1, "b", { c: true }] }; print(x); }
{ const x: Json = { a: [1, () => 1] }; print(x); } // differs: TypeScript points at the variable
{ const x: Tree<number> = { value: 1, kids: [{ value: 2 }] }; print(x); }
{ const x: Tree<number> = { value: 1, kids: [{ value: "2" }] }; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: number = tree.kids![0].kids![0].value; print(x); }
{ const x: string = tree.kids![0].kids![0].value; print(x); } // differs: TypeScript points at the variable
{ const x: Merged<number> = { a: 1, b: [1] }; print(x); }
{ const x: Merged<number> = { a: 1, b: ["1"] }; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: string = merged.b[0]; print(x); }
{ const x: string = longer.next().next().more; print(x); }
{ const x: number = longer.next().more; print(x); } // differs: TypeScript points at the variable
{ const x: Longer = longer.next(); print(x); }
{ const x: Pair = [1]; print(x); }
{ const x: Pair = [1, "a"]; print(x); }
{ const x: Pair = [1, 2]; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: Pair = [1, "a", 2]; print(x); } // differs: TypeScript points at the variable
{ const x: string = pair[1]; print(x); } // differs: TypeScript points at the variable
{ const x: number = pair[0]; print(x); }
{ const x: Tail = ["a", 1, 2, 3]; print(x); }
{ const x: Tail = [1]; print(x); } // differs: TypeScript points at the part that is wrong
{ const x: Tail = ["a", "b"]; print(x); } // differs: TypeScript points at the variable
{ const x: number = tail[3]; print(x); }
{ const x: string = tail[0]; print(x); }
{ const x: readonly [number, string] = [1, "a"]; print(x); }
{ const x: [number, string] = [1, "a"] as readonly [number, string]; print(x); } // differs: TS4104 there
{ const x: number = get(part, "size"); print(x); }
{ const x: string = get(part, "size"); print(x); } // differs: TypeScript points at the variable
{ const x = get(part, "weight"); print(x); } // wording: shown without its alias
{ const x: Event["kind"] = "a"; print(x); }
{ const x: Event["kind"] = "c"; print(x); } // differs: TypeScript points at the variable
{ const x: Without<Event, { kind: "a" }> = { kind: "b", b: "b" }; print(x); }
{ const x: Without<Event, { kind: "a" }> = { kind: "a", a: 1 }; print(x); } // differs: TypeScript points at the part that is wrong
{ const f = <T extends Part>(x: T, k: keyof T): T[keyof T] => x[k]; print(f(part, "size")); }
{ const f = <T extends Part>(x: T): number => x.size; print(f(part)); }
{ const f = <T extends Part>(x: T): T => part; print(f(part)); } // wording: the lines that say why
{ const f = <T>(x: T): Maybe<T> => x; print(f(part)); }
{ const f = <T>(x: Maybe<T>): T => x; print(f(part)); } // wording: a type written in place, or an alias, is shown in short
{ const f = <T>(x: Fixed<T>, k: keyof T): T[keyof T] => x[k]; print(f(part, "size")); }
{ const f = <T extends string>(x: T): string => x; print(f("a")); }
{ const f = <T extends string>(x: string): T => x; print(f("a")); } // wording: the lines that say why
{ const f = <K extends "name" | "size">(k: K): Part[K] => part[k]; print(f("size")); }
{ const f = <K extends "name" | "size">(k: K): Part[K] => part.size; print(f("size")); } // wording: the lines that say why
{ const f = <T>(x: T): Item<T> => x; print(f(part)); } // wording: shown without its alias
lists();
lists("a");
lists(1); // wording: the lines that say why
lists(1, true);
lists("a", true); // differs: TypeScript points at all of the list
lists("a", "b"); // differs: TypeScript points at all of the list
