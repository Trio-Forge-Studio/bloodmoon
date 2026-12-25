import { G, q, q2, q3, f, q5 } from "./parens";
import * as P from "./parens";
export const b1 = q;
export const b2 = q3;
export const b3 = { ...({} as G<string>) };
export const b4 = {} as { a: (G<string>)["a"]; b: (P.Al)["p"]; c: (typeof q)["f"] };
export const b5 = f();
export const b6 = [q5];
