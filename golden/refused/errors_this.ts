// A parameter `this` that is more than a name with a type.
// ---
export {}; class C {} function a(async this: C) {} function b(public this: C) {} function c(readonly this: C, x: 1) {}
export {}; class C {} function a(...this: C) {}
export {}; class C {} function a(this?: C) {}
export {}; class C {} function a(this: C = new C()) {}
export {}; class C {} function a(this: C, this: C) {} function b(x: 1, this: C) {} function c(this: C, x: 1, this: C, this: 1) {}
export {}; function dec(...a: any[]): any {} class C { m(@dec this: C) {} n(@dec x: 1, @dec this: C) {} }
export {}; function dec(...a: any[]): any {} class C {} function a(@dec this: C) {} function b(@dec() this: C) {}
export {}; function dec(...a: any[]): any {} class C { m(this: C, @dec x: 1) {} constructor(this: C) {} get x(this: C) { return 1; } }
export {}; function f(...x?) {} function g(...x?: 1[]) {} function h(...x?: 1) {} function i(...x = 1) {}
