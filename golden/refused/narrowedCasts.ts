// Casts to types that a value cannot have, from literal types that a test left or that were written.
export {};
declare const one: "x";
declare const two: 1 | 2;
declare const some: "x" | undefined;
declare const on: true;
declare const list: "x"[];
// ---
one as number;
two as string;
some as number; // wording: what in the types differs
some as "y";
on as number;
on as false;
one as "y" | "z";
list as "y"[]; // wording: what in the types differs
({ a: 1 }) as { b: number }; // wording: what in the types differs
({ a: "x" }) as { a: number }; // wording: what in the types differs
"x" as 1 | 2;
one as { a: number };
enum E { A, B }⏎declare const e: E.A;⏎e as string;
enum E { A, B }⏎declare const e: E.A;⏎e as E.B;
