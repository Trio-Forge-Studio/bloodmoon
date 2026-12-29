// Fields the constructor types by taking apart a value that asks what the pattern takes.
export {};
declare function same<T>(value: T): [T, T];
declare const given: { c: string; d?: number };
// ---
export class A { a; constructor() { [this.a] = same(1); } }
export class A { a; b; constructor() { [this.a, this.b] = [1, "x"]; } }
export class A { c; d; constructor() { ({ c: this.c, d: this.d = 1 } = { c: "x", d: 2 }); } }
