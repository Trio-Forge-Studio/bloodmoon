// Objects with a method `then` that are no promises: `PromiseLike` asks for a `Promise` as `this`.
declare const like: PromiseLike<number>;
// ---
async function f() { const n: 1 = await like; return like; }
declare const b: PromiseLike<number> | Promise<string>; async function f() { const n: 1 = await b; return b; } // differs: TypeScript settles a union once, and says what is wrong with it only then
declare const b: PromiseLike<number> | Promise<string>; async function f() { const n: 1 = await b; const m: 1 = await b; }
declare const c: { then(this: string, f: (v: number) => void): void }; async function f() { const n: 1 = await c; }
declare const d: { then(this: { then: unknown }, f: (v: number) => void): void }; async function f() { const n: 1 = await d; }
async function f(): Promise<number> { return like; } const g = async () => like; const h = async (): Promise<number> => like;
interface Two { then(this: string, f: (v: number) => void): void; then(f: (v: string) => void): void } declare const e: Two; async function f() { const n: 1 = await e; }
async function f() { const n: 1 = await Promise.all([like, 2]); const s: 1 = await Promise.resolve(like); }
async function f<T extends PromiseLike<number>>(t: T) { const n: 1 = await t; }
class Mine implements PromiseLike<number> { then = undefined! as PromiseLike<number>["then"]; } async function f() { const n: 1 = await new Mine(); }
let g: Awaited<PromiseLike<number>> = "a"; async function f(): Promise<PromiseLike<number>> { return 1; }
new Promise<number>(r => r(1)).then(v => { const n: 1 = v; return like; }); // wording: how the parameter is shown
declare const pick: PromiseLike<number> | PromiseLike<string> | undefined; async function f() { const n: 1 = await pick; } if (like) { print(1); } // differs: as TypeScript 7.1 judges it
class Sub extends Promise<number> { more = 1; } declare const sub: Sub; async function f() { const n: 1 = await sub; }
declare const x: { then(): void } | undefined; async function f() { return await x; } // differs: as TypeScript 7.1 judges it
declare const x: { then(): void } | { then(n: 1): void }; async function f() { return await x; }
declare const x: { then(): void } | { then(n: 1): void }; async function f() { return [await x]; }
declare const x: { then(): void } | { then(n: 1): void }; const f = async () => await x;
