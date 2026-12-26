import * as b from "./names_b";
import * as a from "./names_a";
declare const same: a.Same | b.Same | undefined;
declare const text: b.Text | a.Text;
declare const box: b.Box | a.Box;
declare function pairs<T extends string>(t: T): b.Pair<T> | a.Pair<T>;
const made = <T extends string>(t: T) => { const p = pairs(t); return p; };
print(same, text, box, made("x"));
