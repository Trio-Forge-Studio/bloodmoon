// rules: @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unnecessary-type-assertion
// What an access, an index or a call leaves that TypeScript refuses: an error type too, and no `any`.
declare const box: { own: number; list: Array<string> };
declare const pair: [number, string];
declare const table: { [key: string]: number };
declare const either: { a: number } | { b: string };
declare const word: string;
declare const plain: any;
declare const lost: Missing;
declare class Held {
	own: number;
	static made: string;
	check(this: this, other: Held): void;
}
declare const held: Held;
declare function takes(this: void, a: string): void;
type Kind<T> = T extends string ? { word: T } : { other: T };
declare const kind: Kind<Missing>;
type Keyed<T> = { [K in keyof T]: T[K] };
declare const keyed: Keyed<Missing>;
declare const indexed: Missing["a"];

box.nope;
box.nope.deep;
box.nope();
either.a;
held.nope;
Held.nope;
box["nope"];
box[lost];
pair[5];
word.nope;
box.own();
new box.own();
box.own().then;
globalThis.nope;

takes(box.nope);
takes(either.a);
takes(held.nope);
takes(Held.nope);
takes(box["nope"]);
takes(pair[5]);
takes(box.own());
takes(new box.own());
takes(kind);
takes(keyed);
takes(indexed);
takes(plain.nope);

const a = box.nope;
const b = either.a;
const c = box["nope"];
const d = pair[5];
const e = box.own();
const f = kind;
const g = keyed;
const h = indexed;
const i = plain.nope;
const { nope, own } = box;
const [first, second, third] = pair;
const j = table.nope;
const k = [box.nope, plain];
const l = { a: box.nope };

export function gives() {
	return box.nope;
}
export const arrow = () => held.nope;
export const calls = () => box.own();
export { a, b, c, d, e, f, g, h, i, j, k, l, nope, own, first, second, third };
