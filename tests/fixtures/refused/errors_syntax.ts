// Broken syntax, and what else is said of a file that has some.
// ---
const x = => 1;
export {}; let z = with () => 1; // differs: as TypeScript 7.1 judges it
export {}; if (1) => 2
export {}; await ;
export {}; await
export {}; delete x; delete ;
export {}; const o = { readonly a: 1, public b: 2, static c() {}, readonly: 1, in d: 1, async e: 1, readonly };
export {}; class A { in 0; out x; in = 1; }
export {}; let a = 1; a = ++; [1]++; ({ a: 1 })++; "a"++; f()++; (1)--; (a + 1)++; -a++; ++-a; ++a.b.c;
export {}; for (const of missing) {} for (let  of [1]) {} for (var of of [1]) {}
declare let
export {}; declare function f(implements: number, let: string): void; declare const package: number; namespace N { declare const static: 1; } declare class A { m(yield: 1): void; } let interface = 1;
export {}; const a = 4number; const b = 0x1n; const c = 3in; const d = 1_n;
export {}; import 1; const a = import 0;
const a = 9namespace; const b = 1new;
export {}; await(print(1));
export {}; await (print(1));
export {}; await(print(1), 2);
export {}; const p = await(1);
export {}; { await(1); }
export {}; if (true) await(1);
new.target;
print(new.target); export {};
declare const f: any; f?.`a`; export {};
export {}; declare const nums: Array<number>; for (let of nums) {}
for (x in o) {} export {};
export {}; interface I { [k: string = "a"]: number }
export {}; class C { a = 1; f() { return new.target; } } function g() { return new.target; } const h = () => new.target;
new.foo; export {};
declare let o: Record<string, number>; for (let k in o) {} for (k in o) {} for (const k in o) print(k); export {};
