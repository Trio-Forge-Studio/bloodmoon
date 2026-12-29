// Constructors that return, private names in patterns and tests by `===`, after TypeScript's own tests.
// ---
class B1 { x = 1; constructor() { return 1; } }⏎class D1 { x = 1; constructor() { return undefined!; } }⏎class F1 { foo = ""; constructor() { return { foo: 1 }; } } export {};
// ---
function a2() { for (let x: number | undefined; x! < 1;) { x = x + 1; } }⏎function a3() { for (let x; x! < 1;) { x = x + 1; } }⏎const xs = [1, 2]; for (const [i, v] of pairs(xs)) { const q: string = v; } export {};
// ---
class C { get a() { if (math.random() > 0.5) { return 0; } } } export {};
// ---
declare function match<T>(cb: (value: T) => boolean): T;⏎declare function foo2(point: [number?]): boolean; foo2([match(y => y > 0)]); export {};
// ---
interface InstanceOne { one(): void } interface InstanceTwo { two(): void }⏎declare const instance: InstanceOne | InstanceTwo; declare const ClassOne: { new (): InstanceOne } & { foo: true };⏎if (instance instanceof ClassOne) { instance.one(); }⏎class Priv { private p = 1; } const key = "p";⏎const { ["p"]: p1 } = new Priv(); const { [key]: p2 } = new Priv();⏎abstract class AA { abstract y: number; constructor() { const { y } = this; print(this.y); } }⏎abstract class AB { abstract z: number; }⏎declare const cls: typeof AA | typeof AB; new cls();⏎declare const u: undefined; const { ...r14 } = u;⏎const m4: { (): void } = () => {}; m4<number>(); export {};
