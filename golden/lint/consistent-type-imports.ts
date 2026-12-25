// rules: @typescript-eslint/consistent-type-imports
import A from "a";
import { B } from "b";
import { C, D } from "c";
import { E, F, G, H } from "d";
import * as I from "e";
import J, { K } from "f";
import L, { M, N, } from "g";
import O, * as P from "h";
import Q, * as R from "i";
import { type S, T } from "j";
import { type U, V, W as X } from "k";
import type { Y } from "l";
import { Z, a } from "l";
import { b } from "m";
import { c, d } from "n";
import e, {} from "o";
import f from "p";
import g from "q";
import { h } from "r";
import { i } from "s";
import { j } from "t";
import type k from "u";
import { l } from "v";
import "w";
import { m, n, o, p } from "x";
import q, { r, s } from "y";
import{t}from"z";
import u, { v } from "aa";
import { w /* why */, x } from "ab";
import {
	y, // of y
	z,
	aa,
} from "ac";
import ab, { ac } from "ad";
import * as ad from "ae";
import { ae } from "af";
import { default as af, ag } from "ag";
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
