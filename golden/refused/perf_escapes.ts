// Digits an escape should have and does not, which once stopped the compiler.
// ---
const a = "\u{1 2}";
const a = "\u12-4";
const a = "\u{-}"; const b = "\x-1";
const a = "\u{ffffffffffffffffffffffffffffffff}";
