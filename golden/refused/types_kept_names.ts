// ---
type Orig = { [k: string]: any; str: any };⏎type R = { [K in keyof Orig as {} extends Record<K, any> ? never : K]: any };⏎const x: keyof R = 0;
type Orig = { [k: string]: any; str: any };⏎type R = { [K in keyof Orig as K extends string ? `on_${K}` : never]: any };⏎const x: keyof R = 0;
type Orig = { [k: string]: any; str: any };⏎type R = { [K in keyof Orig as K]: any };⏎const x: keyof R = true;
type Orig = { [k: number]: any; str: any };⏎type R = { [K in keyof Orig as K]: any };⏎const x: keyof R = true;
type R = { [K in keyof any as K extends string ? "s" : K extends number ? "n" : "o"]: any };⏎const x: keyof R = 0;
type R<T> = { [K in keyof T as K extends string ? "s" : K extends number ? "n" : "o"]: any };⏎const x: keyof R<any> = 0;
type R = { [K in "a" | "b" as K extends "a" ? string : K]: any };⏎const x: keyof R = true;
type R<T> = { [K in keyof T as K extends "size" ? "length" : never]: any };⏎const x: keyof R<string[]> = 0;
type G<T extends 1 | 2> = { v: T } & ({ v: 1; a: string } | { v: 2; b: string });⏎type H<T extends 1 | 2> = { [K in keyof G<T>]: string };⏎const x: H<1> = { v: "", b: "" };
type G<T extends 1 | 2> = { v: T } & ({ v: 1; a: string } | { v: 2; b: string });⏎type H<T extends 1 | 2> = { [K in keyof G<T>]: string };⏎declare let a: H<1>;⏎declare const b: H<2>;⏎a = b;
type T1<B extends { [K in keyof B]: Extract<B[Exclude<keyof B, K>], { val: string }>["wal"] }> = B;
type T1<B extends { [K in keyof B]: Extract<B[K], { val: string }>["val"] }> = B;⏎const x: T1<{ a: 1 }> = 0;
type C<T> = T extends number ? number : never;⏎declare function f<T extends { [K in keyof T]: C<T[K]> }>(): T[keyof T]["foo"];
type V = { val: string };⏎declare function f<T extends { [K in keyof T]: Extract<T[K], V>["val"] extends Extract<T[Exclude<keyof T, K>], V>["val"] ? never : any }>(vals: T): void;⏎declare const a: { val: "a" };⏎f({ main: a, other: a });
