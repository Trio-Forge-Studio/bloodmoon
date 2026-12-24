type Key = string | number;
type Many<T> = T | Array<T>;
type Maker<T> = (from: T) => T;
type Built<T> = new (from: T) => T;
type Marks<T> = { [K in keyof T]?: boolean };
type Both<A, B> = A & B;
type Props = Both<{ a: number }, { b: string }>;
type Named = Marks<{ x: number }>;
type Pick2<T> = T extends string ? Many<T> : Marks<T>;
type Kind = "x" | "y";
interface Box<T> { value: Many<T>; kind?: Kind; make: Maker<T>; key: Key | boolean }
declare const box: Box<number>;
declare function takes(props: Props): void;
declare function each<T>(items: Many<T>, make: Maker<T>): T;
interface Pair<P = {}, S = string> { left: P; right: S }
declare class Pair<P> { constructor(left: P); constructor(left: P, more: number); }
// ---
{ const a: { b: Key } = { b: true }; }
{ takes({ a: 1 }); }
{ takes(1); }
{ const a: { b: Named } = { b: 1 }; }
{ const a: { b: Pick2<{ x: number }> } = { b: 1 }; }
{ const a: { b: Pick2<"q"> } = { b: 1 }; }
{ const a: { b: Built<number> } = { b: 1 }; }
{ const a: { b: Box<number>["kind"] } = { b: "z" }; }
{ const a: { b: Box<number>["key"] } = { b: undefined }; }
{ const a: { b: Box<number>["make"] } = { b: 1 }; }
{ const a: { b: Box<number>["make"] } = { b: (x: string) => x }; }
{ const a: { b: Box<number>["value"] } = { b: "a" }; }
{ const f: { b: (x: Key) => void } = { b: 1 }; }
{ const f: { b: { m: Many<Kind> } } = { b: 1 }; }
{ const f: { b: Array<Key> } = { b: 1 }; }
{ const f: { b: Array<Maker<Key>> } = { b: 1 }; }
{ const f: { b: string | number | undefined } = { b: true }; } // wording: the lines under the message
{ const f: { b: Key | undefined } = { b: true }; } // wording: the lines under the message
{ const f: { b: Kind | Key } = { b: true }; }
{ const f: { b: Maker<string> | undefined } = { b: true }; }
{ const f: { b: (Key | boolean) & { q: 1 } } = { b: true }; }
{ const f: { b: Pair<number> } = { b: 1 }; }
{ class Q extends Pair<number> {} new Q("a", 1); }
{ class Q extends Pair<number, boolean, 1> {} }
{ type Local<T> = T | undefined; const a: { b: Local<Kind> } = { b: 1 }; }
{ type Again = Many<Key>; const a: { b: Again } = { b: true }; }
{ class Q extends Pair<number> {} const q: { b: string } = { b: new Q(1).left }; }
{ class Q extends Pair<number, boolean> {} const q: { b: string } = { b: new Q(1).right }; }
{ const a: Pair<1, 2, 3> = new Pair(1); }
