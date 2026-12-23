declare function run(f: () => void): void;
declare function get(): string | undefined;
declare function take(s: string): void;
// ---
export let s1 = get(); if (s1) run(() => take(s1)); // wording: the message
let s2 = get(); if (s2) run(() => take(s2)); export { s2 }; // wording: the message
let s3 = get(); if (s3) run(() => take(s3)); export { s3 as t }; // wording: the message
let s4 = get(); if (s4) run(() => take(s4));
let s5 = get(); if (s5) run(() => take(s5)); type T5 = typeof s5; export type { T5 };
let s6 = get(); if (s6) run(() => take(s6)); export default s6;
