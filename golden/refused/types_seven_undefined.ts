declare function take<T>(f: () => T | undefined): T;
declare function same<T>(f: () => T): T;
declare function either(f: () => number): 1;
declare function either(f: () => number | undefined): 2;
declare function later(f: () => Promise<number> | undefined): void;
declare function given(f: (x: string) => number | undefined): void;
type Or<T> = T | undefined;
// ---
const v: () => number | undefined = () => {};
// ---
const v: () => number | undefined = function () { print(1); };
// ---
const v: () => Or<string> = () => {};
// ---
const v: { m(): number | undefined } = { m() {} };
// ---
const v: { m?: () => number | undefined } = { m: () => { print(1); } };
// ---
class A { f: () => number | undefined = () => {}; }
// ---
const v: () => () => number | undefined = () => () => {};
// ---
const v: (() => number | undefined) | (() => string) = () => {};
// ---
given(x => { print(x); });
// ---
const v: () => number | undefined = () => { if (math.random() > 0.5) return; print(1); };
// ---
const v: () => number | undefined = () => { if (math.random() > 0.5) return 1; };
// ---
const n: 9 = take(() => {});
// ---
const n: 9 = same(() => {});
// ---
const n: 9 = either(() => {}); // wording: as TypeScript 7.1 says it
// ---
later(async () => {});
// ---
later(() => {});
// ---
const v: () => Promise<number | undefined> = async () => { print(1); };
// ---
const v: () => Generator<number, string | undefined> = function* () { yield 1; };
// ---
const v: () => number = () => {};
// ---
const v: () => number | void = () => {};
// ---
const v: () => unknown = () => {}; const n: 9 = v();
// ---
function f(): number | undefined {}
// ---
const f = (): number | undefined => {};
// ---
const v = (() => {}) as () => number | undefined;
// ---
const v = (() => {}) satisfies () => number | undefined; const n: 9 = v;
// ---
const f: <T>() => T | undefined = () => {};
// ---
const f = <T,>(): (() => T | undefined) => () => {};
