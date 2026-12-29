// rules: unused-imports/no-unused-imports, unused-imports/no-unused-vars
import alone from "a";
import * as space from "a";
import { single } from "a";
import { first, middle, last, kept } from "b";
import { kept2, end } from "b";
import { kept3, comma, } from "b";
import d1, { kept4 } from "c";
import kept5, { named } from "c";
import kept6, { named2, } from "c";
import kept7, { named3, named4 } from "c";
import kept8, * as space2 from "c";
import d2, * as space3 from "c";
import type { T1, T2, T3 } from "d";
import type T4 from "d";
import { type T5, type T6 as T7, kept9 } from "d";
import {
	many,
	kept10,
	lines, // a comment
	/* before */ end2,
} from "e";
import { gone /* name */ , kept11 } from "e";
import {noSpace,kept12} from "e";
import d3,{kept13} from "e";
import {
	aloneInLines,
} from "f";

import spaced from "g"; // behind


import spaced2 from "h";

/* between */ import spaced3 from "i"; import kept14 from "j";
import "effect";
import { Linked, Seen, Typed, Returned, InLine, NotTagged, OtherWord } from "k";
import required = require("l");
import inner = kept8.inner;
import { onlyAsType, onlySpace } from "m";
export type U = typeof onlyAsType | onlySpace.X | T2;
/**
 * {@link Linked} and NotTagged
 * @see Seen
 * @param {Array<Typed>} a the text
 * @returns a list of
 *   Returned
 * @see OtherWords
 */
// @see InLine
const variable = 1;
let written = 1;
written = 2;
export function f(param: number) {
	use(kept, kept2, kept3, kept4, kept5, kept6, kept7, kept8, kept9, kept10, kept11, kept12, kept13, kept14);
}
declare function use(...args: Array<unknown>): void;
import atEnd from "n"
