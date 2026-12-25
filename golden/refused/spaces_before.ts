declare namespace A { const a: number; interface I { b: 1 } }
declare global { namespace f { const a: number; } } declare global { function f(x: string): number; }
// ---
declare class A { x: A.I } export const b: string = A.a; export const c: A = 1;
declare class A { x: A.I } export const b = new A().x.b; export const c: 2 = b;
declare function A(): void; export const b = A.a;
export const a: string = f("x"); export const b: string = f.a; f(1); f.b;
export const a = new f();
