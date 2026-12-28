// ---
const a: { "a é": 1; 'b é': 2; "😀": 3; é: 4; "a\u0001": 5 } = 1;
// ---
declare const held: { [K in "a é" | "😀"]: K }; const a: 1 = held;
// ---
const a: { "\uD800": number } = {};
// ---
const a: "😀" = `${"\uD83D" as const}-${"\uDE00" as const}` as const;
// ---
const a: "\uD800" = "x";
// ---
const a: Uppercase<"straße"> = "STRAßE";
// ---
const a: Lowercase<"ΟΣ"> = "οσ";
