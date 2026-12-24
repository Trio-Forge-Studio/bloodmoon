// Strings, numbers and names as errors write them, with their escapes.
// ---
export {}; const a: 1 = "a\"b\\c\nd\te\u0001'`${"; const b: "x\"\n" = 1; 
export {}; const c: { "a\"b": 1 } = { "a\"b": 2, "c\nd": 1 }; type T = `a"${string}\n`; const d: T = "x"; declare const o: {}; o["a\nb"];
enum E { "a\"b" = "c\"d" } const e: E = 1; const f: 1 = E["a\"b"]; export {};
let a: `a${number`;
export {}; class A { get z = 1; }
export {}; print(`a${1`); print("abc
export {}; type T = `\n${string}`; const d: T = "\nx"; const e: T = "x"; const f: `a\`\\${number}\${` = 1;
export {}; const a: { 'a-b': 1, "c'd": 2, 'e"f': 3, "g\\h": 4, 'i\'j': 5 } = 1; const b: 1 = { 'a-b': 1, "c'd": 2, 'e"f': 3, "g\\h": 4 };
export {}; const s: 1 = 'a"b'; const t: 1 = `a"b\``; const u: "é  " = 1; const v: 1 = "\0" + 1; const w: 1 = "\0a\x001"; const x: "\v\f\b\r" = 1;
