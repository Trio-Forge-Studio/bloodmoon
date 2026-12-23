interface Item { id: number; name?: string; at: [number, string] }
declare const o: Item;
declare const maybe: Item | undefined;
declare const xs: number[];
declare const s: string;
let a = 1;
let str = "";
let opt: string | undefined;
const fixed = 1;
declare const ro: { readonly x: number };
declare const ros: readonly number[];
// ---
{ [a, str] = [1, "a"]; }
{ [a, str] = ["a", 1]; }
{ [a, str] = o.at; }
{ [str, a] = o.at; }
{ [, , a] = o.at; } // differs: the message or its place
{ [a] = []; } // differs: the message or its place
{ [a = 1] = []; }
{ [a] = s; }
{ [str] = s; }
{ [a] = 5; } // differs: the message or its place
{ [a] = o; } // differs: the message or its place
{ ({ id: a } = o); }
{ ({ id: str } = o); } // differs: the message or its place
{ ({ name: str } = o); } // differs: the message or its place
{ ({ name: str = "" } = o); }
{ ({ name: str = 1 } = o); } // differs: the message or its place
{ ({ name: opt } = o); }
{ ({ nope: a } = o); } // differs: the message or its place
{ ({ nope: a = 1 } = o); } // differs: the message or its place
{ ({ nope: a = 1 } = {}); }
{ ({ nope: a } = {}); } // differs: the message or its place
{ ({ id: a } = maybe); } // differs: the message or its place
{ ({ at: [a] } = o); }
{ ({ at: [str] } = o); }
{ ({ at: [, a] } = o); }
{ [fixed] = [1]; }
{ ({ id: fixed } = o); } // differs: the message or its place
{ [ro.x] = [1]; } // differs: the message or its place
{ [ros[0]] = [1]; } // wording: the message
{ [xs[0]] = [1]; }
{ [a + 1] = [1]; }
{ [5] = [1]; }
{ ({ id: 5 } = o); }
{ ({ id: a + 1 } = o); }
{ ({ id() {} } = o); } // differs: the message or its place
{ ({ a }); }
{ ({ a = 1 }); } // differs: the message or its place
{ print({ a = 1 }); } // differs: the message or its place
{ ([a]) = [1]; }
{ ({ id: a }) = o; }
{ [a] += [1]; } // differs: the message or its place
{ for ([str] of [["a"]]) print(str); }
{ for ([str] of [[1]]) print(str); }
{ for ({ id: str } of [o]) print(str); } // differs: the message or its place
{ for (str of xs) print(str); }
{ const [p, q = p] = xs; }
{ const [p = q, q] = xs; } // differs: the message or its place
{ const [p = p] = xs; } // wording: the message
{ const { p = q, q } = { p: 1, q: 2 }; } // differs: the message or its place
{ const [p]: [number] = [1]; }
{ const [p, q]: [number] = [1]; } // differs: the message or its place
{ const [p, q = 1]: [number] = [1]; } // differs: the message or its place
{ const { nope } = o; }
{ const { nope = 1 } = o; }
{ const { nope = 1 } = {}; }
{ const { nope } = {}; }
{ const { id } = maybe; }
{ const [p] = o; } // differs: the message or its place
{ const [p]; } // differs: the message or its place
{ const { p }; } // differs: the message or its place
{ let x: number; [x] = [1]; print(x); }
{ let x: number; [x, str] = [1, "" + x]; print(x); }
{ let x: number; ({ id: x } = o); print(x); }
{ let x: number; ({ x } = { x: 1 }); print(x); }
{ let x: string | number = 1; [x] = ["a"]; print(x.size()); }
{ let x: string | number = "a"; [x] = [1]; print(x.size()); } // differs: the message or its place
{ let x: "a" | "b" = "a"; [x] = ["b"]; }
{ let x: "a" | "b" = "a"; [x] = ["c"]; }
{ const [p] = [1]; [p] = [2]; }
