// The overloads of a default export, with and without a name, and what it may stand beside.
export {};
// ---
export default function (a: number): void; export default function (a: string): void; export default function (a: number | string): void {}
export default function (a: number): void; export default function (a: number) {}
export default function (a: number): string; export default function (a: string): void {}
export default function (a: number): void; export default function (a: number): void;
export default function (a: number): void {} export default function (a: number): void;
export default function (a: number): void; let q = 1; export default function (a: number): void {}
export default function (a: number): void; export default function (a: number): void {} export default function (a: number): void {}
export default function f(a: number): void; export default function (a: number): void {}
export default function (a: number): void; export default function f(a: number): void {}
export default function (a: number): void; export default function f(a: number): void {} f(1); f("");
export default function f(a: number): void; export default function f(a: string): void; export default function f(a: number | string): void {} f(1);
export default function (a: number): void; export default function (a: number): void {} export default class {}
export default function (a: number): void; export default function (a: number): void {} export default interface I { b: 1 }
export default function (a: number): void; export default function (a: number): void {} export default 1;
export default function (a: number); export default function (a) {}
export default function <T>(a: T): T; export default function (a: unknown): unknown { return a; }
export default function (this: void, a: number): void; export default function (a: number): void; function g() {}
export default function (a: number): void; function g() {} export default function (a: number): void {}
