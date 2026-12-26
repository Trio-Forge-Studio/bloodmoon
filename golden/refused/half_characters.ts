// ---
const a: { "a é": 1; 'b é': 2; "😀": 3; é: 4; "a\u0001": 5 } = 1;
// ---
declare const held: { [K in "a é" | "😀"]: K }; const a: 1 = held;
// ---
const a: { "\uD800": number } = {};
// ---
const a: "😀" = `${"\uD83D" as const}-${"\uDE00" as const}` as const; // wording: 5.9.3 writes a half as U+FFFD, 7.1.2 as here
// ---
const a: "\uD800" = "x"; // wording: 5.9.3 writes a half as U+FFFD, 7.1.2 as here
// ---
const a: Uppercase<"straße"> = "STRAßE";
// ---
const a: Lowercase<"ΟΣ"> = "οσ";
