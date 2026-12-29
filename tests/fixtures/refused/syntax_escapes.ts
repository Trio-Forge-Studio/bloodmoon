// Escapes that break off, and what TypeScript goes on with. At the end of a file it says something else:
// `syntax/parse.blood` tests that.
declare function tag(...parts: unknown[]): void;
export {};
// ---
let x = "\u{67";
let x = "ab\u{67cd"; let y = 1;
let x = `ab\u{67cd`; let y = 1;
let x = "\u{"; let y = 1;
let x = "\u{110000"; let y = 1;
let x = "\u{67 }"; let y = 1;
let x = "\u{00000000000067}⏎let y = 1;
let x = "\u{00000000000067⏎let y = 1;
let x = "\u{67}ab⏎let y = 1;
let x = "\u12⏎let y = 1;
let x = '\u{67⏎let y = '\x4⏎let z = 1;
let x = `\u{67${1}`;
let x = `${1}\u{67${1}\u{${2}\u{67`;
let y = `a${1}\u{67${2}\x`; let z = `a${1}b\⏎`;
let x "\u{67⏎let y = 1;
let x "\u12⏎let y = 1;
class C { "\u12" "\u{67⏎ x = 1 } enum E { "\u{67" = 1 } type T = "\u{67" | `\u{67`;
class C { ) "\u12" ) "\u{67⏎ x = 1 }
import "\u{67"; import x from "\u{67⏎let y = 1;
type T = `\u{67`; const t: T = "g"; type U = `\u12${string}`; type V = `\x41`; const v: V = "B";
type T = `a${string}\u{67${number}\x`;
tag`\u{67`; tag`\u12${1}\u{`; const n: never = 1;
