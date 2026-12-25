// rules: simple-import-sort/imports
import { b, a } from "a";
import {b1,a1,} from "b";
import c, { type b2, a2 as d, a2 as c2 } from "c";
import {
	b3, // of b3
	a3, // of a3
} from "d";
import {
	b4,
	a4 // of a4
} from "e";
import { // of the brace
	b5,

	// of a5
	a5,
	/* of c5 */ c5

	// of the end
} from "f";
import { b6, /* of a6 */ a6 /* behind a6 */, c6 /* two
	lines */ } from "g";
import { b7, a7, /* of the end */ } from "h";
import { /* of the brace */ b8, a8 } from "i";
import {
	b9, /* two
	lines */ a9 } from "j";
import {b10,a10}from "k";
import {
	// alone

	only
} from "l";
import { d11, /* x */
	c11, b11 as a11, b11, B11, b12, b2x as z } from "m";
import /* one */ { b13 /* two */ , /* three */ a13 } /* four */ from /* five */ "n" /* six */ ;
