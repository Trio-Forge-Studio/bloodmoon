// `super` in a class that extends `null`, which TypeScript says before anything roblox-ts refuses.
export {};
declare const nothing: null;
// ---
class C extends null { m() { return super.x; } }
class C extends null { m() { return super.x(); } }
class C extends null { m() { return super["x"]; } }
class C extends null { m() { return super.m(); } }
class C extends null { m() { return super.toString(); } }
class C extends null { static m() { return super.x; } }
class C extends null { m() { super.x = 1; } }
class C extends null { m() { delete super.x; super.x++; super.y += 1; } }
class C extends null { m() { const { x } = super.y; return x; } }
class C extends null { m() { return super.x?.y; } }
class C extends null { m() { return `${super.x}`; } n() { return super["a"]() + super[1]; } }
class C extends null { a = super.x; }
class C extends null { static { super.x; } static y = super.z; }
class C extends null { get a() { return super.x; } }
class C extends null { m() { return () => super.x; } }
class C extends null { m() { return { a() { return super.x; } }; } }
class C extends null { constructor() { super(); super.x; } }
class C extends null { constructor() { super.x; } }
class C extends null { constructor(a = super.x) { super(); } }
class C extends null { [super.x]() {} }
class C extends null { m() { return super.#x; } #x = 1; }
class C extends (null) { m() { return super.x; } }
class C extends nothing { m() { return super.x; } }
class C extends undefined { m() { return super.x; } }
interface C extends B {} interface B { x: number } class C extends null { m() { return super.x; } }
class B { x() { return 1; } } class C extends B { constructor(a = super.x()) { super(); } }
class C { constructor(a = super.x) {} }
