declare const tag: unique symbol;
declare const other: unique symbol;
declare const s: symbol;
interface Tagged { [tag]: number; readonly [other]: string }
declare const t: Tagged;
// ---
const a1 = Symbol(); print(a1); // wording: the message
const a2 = Symbol("a"); print(a2); // wording: the message
const a3 = Symbol.for("a"); print(a3); // differs: the message or its place
print(`${s}`);
print(`${tag}`);
print(s + "a");
print(s + 1);
print(s < s);
print(-s);
print(s === tag);
print(tag === other); // wording: the message
let a4: unique symbol; // differs: the message or its place
declare let a5: unique symbol; // differs: the message or its place
print(s.toString()); // differs: the message or its place
print(s.description); // differs: the message or its place
const b1: typeof tag = other; // differs: the message or its place
const b2: typeof tag = s; // differs: the message or its place
const b3: symbol = tag; print(b3);
let b4 = tag; b4 = other; print(b4);
print(t[tag].size()); // differs: the message or its place
print(t[tag] + 1);
t[tag] = 1;
t[tag] = "a"; // differs: the message or its place
t[other] = "a"; // differs: the message or its place
print(t[s]);
const c1: Tagged = { [tag]: 1, [other]: "a" }; print(c1);
const c2: Tagged = { [tag]: 1 }; // differs: the message or its place
const c3: Tagged = { [tag]: "a", [other]: "a" }; // differs: the message or its place
const c4: { a: number } = { a: 1, [tag]: 1 }; // wording: the message
const c5: string = s; // differs: the message or its place
const c6: object = s; // differs: the message or its place
const c7: defined = s; print(c7);
const c8: unknown = s; print(c8);
const d1: { [K in typeof tag | typeof other]: number } = { [tag]: 1, [other]: 2 }; print(d1[tag]);
const d2: keyof Tagged = tag; print(d2);
const d3: keyof Tagged = s; // differs: the message or its place
const d4: { [k: symbol]: number } = { [tag]: 1 }; print(d4[s], d4[tag]);
const d5: { [k: symbol]: number } = { [tag]: "a" }; // differs: the message or its place
const { [tag]: e1 } = t; print(e1 + 1);
const { [other]: e2 } = t; print(e2 + 1);
const e3: { a: symbol } = { a: tag }; print(e3);
const e4 = { a: tag }; const e5: { a: typeof tag } = e4; print(e5); // differs: the message or its place
const e6 = tag; const e7: typeof tag = e6; // differs: the message or its place
function e8() { return tag; } const e9: typeof tag = e8(); // differs: the message or its place
interface F1 { x: unique symbol } // differs: the message or its place
function f2(x: unique symbol) { print(x); }
type F3 = { readonly x: unique symbol }; declare const f3: F3; const f4: symbol = f3.x; print(f4);
print(-tag);
print({ [s]: 1 }[tag]);
const f5: { [k: symbol]: number } = { a: 1 }; // wording: the message
const f6: { [k: string]: number } = { [tag]: 1 };
