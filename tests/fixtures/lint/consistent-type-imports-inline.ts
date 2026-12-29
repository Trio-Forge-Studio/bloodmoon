// rules: @typescript-eslint/consistent-type-imports [{ "fixStyle": "inline-type-imports", "disallowTypeAnnotations": false, "prefer": "type-imports" }]
import A from "a";
import { B } from "b";
import { C, D } from "c";
import { E, F, G as H } from "d";
import * as I from "e";
import J, { K, L } from "f";
import M, { N, O } from "g";
import P, { Q } from "h";
import R, * as S from "i";
import { type T, U } from "j";
import V, { W } from "k";
type All = [A, B, C, E, H, I.T, K, M, N, P, Q, S.T, U, W, import("a").B];
use(D, F, J, L, O, R);
use(V);
declare function use(...args: Array<unknown>): void;
