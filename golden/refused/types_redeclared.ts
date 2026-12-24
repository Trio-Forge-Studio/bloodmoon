export {};
// ---
{ let a = 1; let a = 2; let a = 3; }
{ const [a, a] = [1, 2]; }
{ function f(a: number, a: number) {} }
{ function f(a: number) { let a = 1; } }
{ function f({ a }: { a: number }, a: number) {} }
{ function f() {} let f = 1; }
{ let f = 1; function f() {} }
{ let f = 1; class f {} }
{ class f {} let f = 1; }
{ class f {} class f {} }
{ enum f { A } let f = 1; }
{ let f = 1; enum f { A } }
{ function f(this: void, a: number, [a]: [number]) {} }
{ let a = 1; for (const a of [1]) print(a); }
{ try { } catch (e) { let e = 1; } }
{ function f<T, T>() {} }
{ function f(): void; function f() {} const f = 1; }
{ const f = function g(g: number) { return g; }; }
{ const f = function g() { const g = 1; return g; }; }
{ function f(a: number) { function a() {} } }
{ function f(a: number) { { let a = 1; } } }
{ function f(a: number) { class a {} } }
{ function f({ a }: { a: number }) { const { a } = { a: 1 }; } }
{ const f = (a: number) => { const a = 1; }; }
{ class K { constructor(a: number) { const a = 1; } m(b: number) { let b = 1; } } }
{ function f(a: number) { interface a { x: 1 } type T = a; } }
{ const a = 1, b = 2, a = 3; }
{ function f(a: number, b = () => { let a = 1; }) {} }
{ switch (1 as number) { case 1: let a = 1; break; case 2: let a = 2; } }
{ enum f { A } class f {} }
