// rules: @typescript-eslint/consistent-type-imports
import type A from "a";
import type { B } from "b";
import type { C} from "c";
import { D } from "c";
import type { E, G} from "d";
import { F, H } from "d";
import type * as I from "e";
import type J from "f";
import { K } from "f";
import type { N} from "g";
import type L from "g";
import { M } from "g";
import type * as P from "h";
import type O from "h";
import type Q from "i";
import * as R from "i";
import type { T } from "j";
import { type S } from "j";
import type { V} from "k";
import { type U, W as X } from "k";
import type { Y , Z} from "l";
import { a } from "l";
import type { b } from "m";
import { c, d } from "n";
import type e from "o";
import type f from "p";
import type g from "q";
import type { h } from "r";
import type { i } from "s";
import type { j } from "t";
import type k from "u";
import { l } from "v";
import "w";
import type { m, o} from "x";
import { n, p } from "x";
import type { r, s } from "y";
import type q from "y";
import type{t}from"z";
import type { v } from "aa";
import u from "aa";
import type { w /* why */} from "ab";
import { x } from "ab";
import type {
	y,
	aa} from "ac";
import { // of y
	z
} from "ac";
import type { ac } from "ad";
import type ab from "ad";
import * as ad from "ae";
import type { ae } from "af";
import type { ag } from "ag";
import { default as af } from "ag";
type All = [A, B, C, E, G, I.T, J, L, N, O, P.T, Q, T, V, Y, Z, typeof b, e, typeof f.x, h.T, m, o, q, r, s, t, v, w, y, aa, ab, ac];
use(D, F, H, K, M, R, X, a, d, n, p, u, x, z);
type Keyed = { [i.key]: number };
interface Keys { [j]: number; [g.a.b]: number }
class Uses extends ad.Base implements ae {}
export { l };
export default af;
let ah: ag;
declare function use(...args: Array<unknown>): void;
type Made = import("a").B | typeof import("b") | import("c").D<number>;
