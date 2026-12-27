// `await` in the decorator of a parameter, which stands outside of the function, and where nothing follows it.
declare function dec(a: any): any;
declare const value: Promise<number>;
export {};
// ---
function fn(value: Promise<number>): any { class C { async method(@dec(await value) arg: number) {} } return C; }
async function fn(value: Promise<number>) { class C { async method(@dec(await value) arg: number) {} } return C; }
function fn(value: Promise<number>): any { class C { method(@dec(await value) arg: number) {} @dec(await value) m() {} @dec(await value) async n() {} @dec(await value) p = 1; } return C; }
class C { async method(@dec(await value) arg: number) {} method2(@dec(await value) arg: number) {} constructor(@dec(await value) x: number) {} }
class C { async method(@dec(await value) arg: number = await value) {} async m2(q = await value) {} } async function f(q = await value) {}
async function f() { class C { constructor(@dec(await 1) x: number) {} async m(@dec(await 1) x: number) { class D { n(@dec(await 1) y: number) {} } } } }
function* f() { class C { constructor(@dec(yield 1) x: number) {} } }
class E { static { class F { m(@dec(await 1) x: number) {} } } }
class C { m(@dec(() => { await 1; }) x) {} }
class C7 { method1(@await [x]) {} method2(@await(1) [x]) {} method3(@(await) [x]) {} }
class C7 { method3(@(await) x) {} } class C8 { @(await) m() {} }
class C7 { async method3(@(await) [x]) {} async m4(@await [x]) {} } // differs: TypeScript does not read such a method again
class C7 { method3(@await x) {} m(q = await) {} async n(q = await) {} }
class C7 { method3(@(await)) {} } @(await) class D {} @await class E {}
(await); let y = (await); f(await); [await];
await; await + 1; if (await) {} for (const x of await) {} [...await];
let f = (await) => 1; let g = await => 1; let h = (q = await) => 1; let i = { await }; let j = { q: await };
function f() { return (await); } class D { x = await; static y = await; [await] = 1; }
const x: typeof await = 1; label: await; `${await}`; await.x; await(1); new await();
