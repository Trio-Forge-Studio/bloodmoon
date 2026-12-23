// ---
{ function make<T>(value: T) { return { read: () => value, next: () => make([value]) }; } const s: string = make(1).next().read(); } // differs: TypeScript points at the variable
{ function make<T>(value: T) { return { read: () => value, next: () => make([value]) }; } const s: number = make(1).next().next().read()[0][0]; }
{ function make<T>(value: T) { return { read: () => value, next: () => make([value]) }; } let x = make(1); x = make(2); }
{ interface Grow<T> { value: T; next: Grow<T[]> } const f = (g: Grow<number>): Grow<unknown> => g; }
{ interface Grow<T> { value: T; next: Grow<T[]> } const f = (g: Grow<number>) => { const n: string[] = g.next.value; }; } // differs: TypeScript points at the variable
{ type List<T> = List<[T]>[]; const f = (l: List<string>): List<number> => l; }
{ type Wrap<T> = [T, Wrap<T[]>?]; const f = (w: Wrap<1>): Wrap<number> => w; }
{ type A<T> = { a: A<T[]> }; type B<T> = { a: B<T[]> }; const f = (b: B<string>): A<number> => b; }
{ type A<T> = { v: T; a: A<T[]> }; type B<T> = { v: T; a: B<T[]> }; const f = (b: B<1>): A<number> => b; }
{ type Rec<K extends string | number | symbol, V> = { [P in K]: V }; const f = <T extends Rec<K, unknown[]>, K extends keyof T>(t: T, k: K) => t[k].size(); }
{ type Deep<T> = T extends [infer H] ? Deep<[[H]]> : never; type X = Deep<[1]>; const x: X = 1; }
{ type Peel<T> = T extends { then: infer F } ? Peel<F> : T; const f = <T, K extends keyof T>(p: Peel<T[K]>): T[K] => p; } // wording: TypeScript names the alias
