declare function pair(): LuaTuple<[number, string]>;
declare function nums(): LuaTuple<Array<number>>;
declare function two(a: number, b: string): void;
declare function opt(a: number, b?: string): void;
declare function rest(a: number, ...b: Array<string>): void;
declare const tup: [number, string];
declare const arr: Array<number>;
declare const words: Array<string>;
declare const m: Map<string, number>;
// ---
{ two(...tup); }
{ two(...pair()); }
{ two(1, ...tup); } // differs: the message or its place
{ two(...arr); }
{ opt(...tup); }
{ opt(1, ...words); }
{ rest(...tup); }
{ rest(...arr); }
{ rest(1, ...words); }
{ rest(1, ...arr); }
{ rest(1, ...tup); }
{ rest(...tup, 1); }
{ two(...[1, "a"]); }
{ two(...["a", 1]); } // differs: the message or its place
{ two(...[1]); } // differs: the message or its place
{ m.set(...arr); }
{ const x: string = pair(); } // differs: the message or its place
{ const x: [number, string] = pair(); }
{ const x: [string, number] = pair(); } // differs: the message or its place
{ const x: LuaTuple<[number, string]> = [1, "a"]; } // differs: the message or its place
{ const x: number = pair()[0]; }
{ const x: string = pair()[0]; } // differs: the message or its place
{ const x: number = pair()[1]; } // differs: the message or its place
{ const x: boolean = pair()[2]; } // differs: the message or its place
{ const x: Array<number | string> = pair(); }
{ const x: Array<number> = pair(); } // differs: the message or its place
{ const [x, y, z] = pair(); }
{ const [x, y] = pair(); const z: number = y; } // differs: the message or its place
{ const [x] = nums(); const z: string = x; } // differs: the message or its place
{ function f(): LuaTuple<[number, string]> { return $tuple(1, "a"); } }
{ function f(): LuaTuple<[number, string]> { return $tuple("a", 1); } } // differs: the message or its place
{ function f(): LuaTuple<[number, string]> { return $tuple(1); } } // differs: the message or its place
{ function f(): LuaTuple<[number, string]> { return $tuple(1, "a", 2); } } // differs: the message or its place
{ function f(): LuaTuple<[number, string]> { return [1, "a"]; } } // differs: the message or its place
{ function f(): LuaTuple<[number, string]> { return pair(); } }
{ function f(): LuaTuple<[number]> { return pair(); } } // differs: the message or its place
{ function f(): [number, string] { return $tuple(1, "a"); } }
{ function f(): LuaTuple<["a" | "b", 1 | 2]> { return $tuple("a", 1); } }
{ function f(): LuaTuple<["a" | "b"]> { return $tuple("c"); } } // differs: the message or its place
{ function f(): LuaTuple<[true, string] | [false, number]> { return $tuple(true, "x"); } } // differs: the message or its place
{ function f(): LuaTuple<[Array<"a">, { k: "z" }]> { return $tuple(["a"], { k: "z" }); } }
{ function f(): LuaTuple<number> { return $tuple(1); } } // differs: the message or its place
{ function f(): LuaTuple<[(v: number) => number]> { return $tuple((v) => v + 1); } }
{ function f() { return $tuple(1, "a"); } const x: string = f()[1]; }
{ function f() { return $tuple(1, "a"); } const x: string = f()[0]; } // differs: the message or its place
{ function f(q: boolean) { return q ? pair() : nums(); } const x: string = f(true)[0]; } // differs: the message or its place
{ const [ok, v] = pcall(() => 1); const n: number = v; } // differs: the message or its place
{ const [ok, v] = pcall((n: number) => n, "a"); } // differs: the message or its place
{ const n: number = "a".gsub("a", "b")[1]; }
{ const n: number = "a".gsub("a", "b")[0]; } // differs: the message or its place
{ const n: number = select("#", 1, 2); }
{ const n: number = select(2, 1, 2); } // differs: the message or its place
{ const x = [true] as LuaTuple<[boolean]>; }
{ const x = [1] as LuaTuple<[string]>; } // wording: the message
{ const x = [1, 2] as LuaTuple<[number]>; } // wording: the message
{ const x = [1, "a"] as LuaTuple<Array<number | string>>; }
{ const x = pair() as [number, string]; }
{ const x = pair() as [string, string]; } // wording: the message
{ const x = tup as [1, string]; }
{ const x = tup as [string, string]; } // wording: the message
{ const x = tup.pop(); }
{ const x: Array<defined> = tup; }
{ const x: Array<string> = tup; } // differs: the message or its place
{ const x: ReadonlyArray<number | string> = tup; }
{ const x: { [k: number]: string } = { 1: "a" }; }
{ const x: { [k: number]: string } = { 1: 2 }; } // differs: the message or its place
{ const y = { 1: "a", b: 1 }; const x: { [k: number]: string } = y; }
{ const y = { 1: 2, b: 1 }; const x: { [k: number]: string } = y; } // differs: the message or its place
