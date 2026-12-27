export {};
// ---
interface L { next: L; v: number } interface M { next: M; v: string } declare const l: L; const m: M = l;
interface L { next(): L; v: number } interface M { next(): M; v: string } declare const l: L; const m: M = l;
interface L { next(): L; v: number } interface M { next(): M; v: number; w: string } declare const l: L; const m: M = l;
interface L { a(): L2 } interface L2 { b(): L; v: number } interface M { a(): M2 } interface M2 { b(): M; v: string } declare const l: L; const m: M = l;
interface L { next(): L; (): number } interface M { next(): M; (): string } declare const l: L; const m: M = l;
interface L { next(x: number): L; v: number } interface M { next(x: number): M; v: string } declare const l: L; const m: M = l;
interface L { next(x: string): L; v: number } interface M { next(x: number): M; v: string } declare const l: L; const m: M = l;
interface L { next(): L | string; v: number } interface M { next(): M | string; v: string } declare const l: L; const m: M = l; // wording: what leads back to itself inside a union or a list is told of once
interface L { next(): L[]; v: number } interface M { next(): M[]; v: string } declare const l: L; const m: M = l; // wording: what leads back to itself inside a union or a list is told of once
class A { next() { return this; } v = 1; } class B { next() { return this; } v = ""; } const m: B = new A();
