type If<T> = T extends string ? T : number;
type Text<T> = T extends string ? T : never;
type Item<T> = T extends (infer U)[] ? U : T;
type Boxed<T> = [T] extends [string] ? { held: T } : never;
type Named<T, K extends keyof T> = T[K] extends string ? T[K] : never;
type Twice<T> = T extends string ? (T extends "a" | "b" ? T : 1) : 2;
interface Has<T extends string> { text: T }
type Wrapped<T> = T extends string ? Has<T> : never;
type Lists<T> = T extends unknown[] ? { all: T } : never;
type Takes<T> = T extends string ? (value: T) => void : never;
type Sized<T> = T extends { size: number } ? T["size"] : never;
// ---
{ function f<T>(x: If<T>) { const s: string | number = x; } }
{ function f<T>(x: If<T>) { const s: defined = x; } }
{ function f<T>(x: If<T>) { const s: string = x; } } // wording: shown without its alias
{ function f<T>(x: Text<T>) { const s: string = x; } }
{ function f<T>(x: Text<T>) { const s: number = x; } } // wording: shown without its alias
{ function f<T>(x: Text<T>) { const s: T = x; } }
{ function f<T>(x: Text<T>) { return x.size(); } }
{ function f<T>(x: Boxed<T>) { const s: string = x.held; } }
{ function f<T>(x: Boxed<T>) { const s: number = x.held; } } // wording: shown without its alias
{ function f<T, K extends keyof T>(x: Named<T, K>) { const s: string = x; } }
{ function f<T, K extends keyof T>(x: Named<T, K>) { const s: T[K] = x; } }
{ function f<T>(x: Twice<T>) { const s: "a" | "b" | 1 | 2 = x; } }
{ function f<T>(x: Twice<T>) { const s: string = x; } } // wording: shown without its alias
{ function f<T>(x: Wrapped<T>) { const s: string = x.text; } }
{ function f<T>(x: Wrapped<T>) { const s: Has<string> = x; } }
{ function f<T>(x: Lists<T>) { const s: unknown[] = x.all; } }
{ function f<T>(x: Lists<T>) { const s: T = x.all; } }
{ function f<T>(x: Lists<T>) { const s: string[] = x.all; } } // wording: shown without its alias
{ function f<T>(x: Takes<T>, y: Text<T>) { x(y); } }
{ function f<T>(x: Takes<T>) { x("a"); } } // wording: shown without its alias
{ function f<T>(x: Sized<T>) { const s: number = x; } }
{ function f<T>(x: Item<T>) { const s: string = x; } } // wording: shown without its alias
{ function f<T>(s: string): If<T> { return s; } } // wording: shown without its alias
{ function f<T>(x: Text<T>): If<T> { return x; } }
{ function f<T extends string | number>(x: If<T>) { const s: string | number = x; } }
{ function f<T extends string | number>(x: Text<T>) { const s: string = x; const n: T = x; } }
{ function f<T extends "a" | 1>(x: Text<T>) { const s: "a" = x; } }
