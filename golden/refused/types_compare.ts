type A = { a: number | string; f(): 1 | 2 };
interface Node2<T> { value: T; next?: Node2<T> }
class P { private x = 1; y = 2; }
class Q { private x = 1; y = 2; }
enum E { One, Two }
enum F { One, Two }
declare const a: A;
declare const p: P;
declare const e: E;
declare const node: Node2<number | string>;
declare const get: () => LuaTuple<[false | 0 | undefined, number]>;
declare const one: () => 1;
declare const g: (x: string) => 1 | 2;
declare const h: (x: string | number, y: number) => string;
declare const tuple: LuaTuple<[number, string]>;
declare const list: Array<number | string>;
declare const map: Map<string, number | string>;
export {};
// ---
{ print(get as IterableFunction<LuaTuple<[boolean | number | undefined, number]>>); }
{ print(one as IterableFunction<number>, one as () => number, one as IterableFunction<number | string>); }
{ print(one as () => 2); } // wording: what in the types differs
{ print(one as () => string); } // wording: what in the types differs
{ print(g as (x: string | number) => 2 | 3); }
{ print(g as (x: number) => 2 | 3); } // wording: what in the types differs
{ print(g as (x: "a") => number | string); }
{ print(h as (x: string) => string); }
{ print(h as () => string | undefined); }
{ print(h as () => number); } // wording: what in the types differs
{ print(tuple as LuaTuple<[number | undefined, 1 | "a"]>); }
{ print(tuple as LuaTuple<[1, number]>); } // wording: what in the types differs
{ print(tuple as [1, string | number]); }
{ print(tuple as LuaTuple<[number]>); } // wording: what in the types differs
{ print(list as Array<string | boolean>, list as Array<1>); }
{ print(list as Array<boolean>); } // wording: what in the types differs
{ print(map as Map<string, boolean | string>); }
{ print(map as Map<number, string>); } // wording: what in the types differs
{ print(map as Map<string, boolean>); } // wording: what in the types differs
{ print(a as { a: boolean | string; f(): 2 | 3 }); }
{ print(a as { a: 1; b: number }); } // wording: what in the types differs
{ print(a as { a: boolean | string; f(): 3 }); } // wording: what in the types differs
{ print(a as { a?: boolean | string }); }
{ print(a as { a: boolean | string; b?: number }); }
{ print(p as Q); } // wording: what in the types differs
{ print(p as { y: number | string }, p as { y: 3 }); }
{ print(p as { y: string }); } // wording: what in the types differs
{ print(e as F); }
{ print(e as number, e as E.One, 1 as E); }
{ print(node as Node2<string | boolean>); }
{ print(node as Node2<boolean>); } // wording: what in the types differs
{ print(node as { value: string; next: { value: boolean | number } }); }
{ print(a === (undefined! as { a: boolean | string; f(): 2 | 3 })); }
{ print(a === (undefined! as { a: boolean })); } // wording: what in the types differs
{ print(one === (undefined! as () => number | string)); }
{ print(one === (undefined! as () => string)); } // wording: what in the types differs
{ switch (list) { case undefined! as Array<string | boolean>: } }
{ switch (list) { case undefined! as Array<boolean>: } } // wording: what in the types differs
{ function f<T extends number | string>(v: T) { return [v as 1, v as string | boolean]; } }
{ function f<T extends number>(v: T) { return v as string; } } // wording: what in the types differs
{ function f<T extends number>(v: Array<T>) { return v as Array<1>; } }
{ function f<T extends number>(v: Array<T>) { return v as Array<string>; } } // wording: what in the types differs
{ function f<T, U>(v: T) { return v as U; } } // wording: what in the types differs
{ print([1, 2] as [number, string]); } // wording: what in the types differs
{ print({ x: 1 } as { x: string | number; y: number }); }
{ print({ x: 1, y: 2 } as { x: "a" | 1 }); }
{ print({ x: "b" } as { x: "a" | 1 }); } // wording: what in the types differs
{ print([true] as LuaTuple<[value: boolean]>, tuple as LuaTuple<[a: 1, b: string | boolean]>); }
{ const f = undefined! as () => LuaTuple<[number | undefined, undefined]>; print(f as IterableFunction<LuaTuple<[number, number?]>>); }
{ const v = undefined! as [number | string]; print(v as [number | boolean, string?]); }
{ const v = undefined! as [number, string?]; print(v as [number, string | boolean]); }
{ const v = undefined! as [number, string?]; print(v as [boolean, string]); } // wording: how optional elements show
{ const v = undefined! as [number, ...string[]]; print(v as [1 | "x", ...(string | boolean)[]]); }
{ const v = undefined! as [number, ...string[]]; print(v as [number, ...boolean[]]); } // wording: what in the types differs
{ const v = undefined! as [number | string, boolean]; print(v as Array<number | boolean>); }
{ const v = undefined! as Array<number | string>; print(v as [number | boolean, string]); }
{ const v = undefined! as { o: [number, string?]; p: 1 }; print(v as { o: [number, string] }); } // wording: what in the types differs
{ const v = undefined! as { o: [number, string?]; p: 1 }; print(v as { o: [number, string | undefined] }); } // wording: what in the types differs
{ const v = undefined! as { o: [number, string]; p: 1 }; print(v as { o: [number, string?] }); }
{ const v = undefined! as { o: [number, string]; p: 1 }; print(v as { o: [number] }); } // wording: what in the types differs
{ const v = undefined! as { o: [number, string]; p: 1 }; print(v as { o: [number, string, number?] }); }
{ const v = undefined! as { o?: number; p: 1 }; print(v as { o: number }); }
{ const v = undefined! as { (): 1; p: 1 }; print(v as IterableFunction<number>); } // wording: what in the types differs
{ const v = undefined! as { (): LuaTuple<[number | undefined, undefined]> }; print(v as IterableFunction<LuaTuple<[number, number?]>>); }
{ const v = undefined! as { (): LuaTuple<[number | undefined, undefined]> }; print(v as IterableFunction<LuaTuple<[number, number | undefined]>>); }
{ const v = undefined! as { o: LuaTuple<[number, string?]>; p: 1 }; print(v as { o: LuaTuple<[number, string]> }); }
{ const v = undefined! as { o: Array<number | string>; p: 1 }; print(v as { o: [number | boolean, string] }); } // wording: what in the types differs
{ const v = undefined! as { o: [number, string?]; p: 1 }; print(v as { o: [number, ...string[]] }); }
{ const v = undefined! as { o: [number, ...string[]]; p: 1 }; print(v as { o: [number, string] }); } // wording: what in the types differs
{ const v = undefined! as { o: [number, ...string[]]; p: 1 }; print(v as { o: [number, string?] }); } // wording: what in the types differs
{ const v = undefined! as { o: [number, ...string[]]; p: 1 }; print(v as { o: [number, string, ...string[]] }); } // wording: what in the types differs
