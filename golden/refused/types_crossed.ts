// Unions that come of an intersection of unions, and comparisons that TypeScript gives up.
// ---
type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"; type Code = `${1 | 2 | 3}${Digit}${Digit}${Digit}` | undefined; type Side = { a: string } | { b: number }; function f(x: Code, y: Code & Side) { x = y; } function g(x: Code | false, y: Code & Side) { x = y; } function h(x: Code | false, y: Code & Side) { x = y; } function i(x: { p: Code | false }, y: { p: Code & Side }) { x = y; }
type Word = "a" | "b"; type Side = { a: string } | { b: number }; declare const both: Word & Side; declare const word: Word; const w: Word = both; const m: Word | 1 = word; const s: Side = both; const n: 1 | "a" = both;
