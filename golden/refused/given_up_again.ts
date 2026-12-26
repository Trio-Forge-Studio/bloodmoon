// Comparisons that TypeScript gives up, asked again: what it says then depends on which of them it remembers.
// Each takes its time, so they are few and on lines of their own: the test deals the lines out.
// ---
type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"; type Code = `${1 | 2 | 3}${Digit}${Digit}${Digit}` | undefined; type Side = { a: string } | { b: number }; function f(x: Code | false, y: Code & Side) { x = y; } function g(x: Code | false, y: Code & Side) { x = y; } function h(x: { p: Code | false }, y: { p: Code & Side }) { x = y; }
type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"; type Code = `${1 | 2 | 3}${Digit}${Digit}${Digit}` | undefined; type Side = { a: string } | { b: number }; function f(x: { p: Code | false }, y: { p: Code & Side }) { x = y; } function g(x: Code | false, y: Code & Side) { x = y; }
type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"; type Code = `${1 | 2 | 3}${Digit}${Digit}${Digit}` | undefined; type Side = { a: string } | { b: number }; function f(x: { p: Code | false }, y: { p: Code & Side }) { x = y; } function g(x: { p: Code | false }, y: { p: Code & Side }) { x = y; }
