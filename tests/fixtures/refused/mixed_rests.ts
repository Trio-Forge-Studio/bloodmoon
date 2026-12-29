// The rest of a union: what is left of each member is told apart only by when it was made. Each with the members declared in both orders,
// and with the one that comes last read first.
export {};
// ---
interface B { k: "b"; y: string }⏎interface A { k: "a"; x: number }⏎declare const u: B | A;⏎const { k, ...r } = u;⏎r.k;
interface A { k: "a"; x: number }⏎interface B { k: "b"; y: string }⏎declare const u: A | B;⏎const { k, ...r } = u;⏎r.k;
interface A { k: "b"; y: string }⏎interface B { k: "a"; x: number }⏎declare const b: B;⏎declare const u: B | A;⏎const { k, ...r } = u;⏎r.k;
interface B { k: "b"; y: string }⏎interface A { k: "a"; x: number }⏎declare const u: B | A;⏎let k: string;⏎let r: { x: number };⏎({ k, ...r } = u);
interface A { k: "a"; x: number }⏎interface B { k: "b"; y: string }⏎declare const u: A | B;⏎let k: string;⏎let r: { x: number };⏎({ k, ...r } = u);
interface A { k: "b"; y: string }⏎interface B { k: "a"; x: number }⏎declare const b: B;⏎declare const u: B | A;⏎let k: string;⏎let r: { x: number };⏎({ k, ...r } = u);
