// rules: simple-import-sort/imports
import { a,b } from "a";
import {a1,b1,} from "b";
import c, { a2 as c2,a2 as d, type b2 } from "c";
import {
	a3, // of a3
	b3, // of b3
} from "d";
import {
	a4, // of a4
	b4} from "e";
import { // of the brace
	// of a5
	a5,
	b5,
	/* of c5 */ c5
	// of the end
} from "f";
import { a6 /* behind a6 */, b6, /* of a6 */ c6 /* two
	lines */ } from "g";
import { a7, /* of the end */b7,  } from "h";
import { /* of the brace */ a8,b8 } from "i";
import {
/* two
	lines */ a9,	b9 } from "j";
import {a10,b10}from "k";
import {
	// alone
	only
} from "l";
import { b2x as z,B11, b11 as a11, b11, b12, 	c11, d11/* x */
 } from "m";
import /* one */ { a13,b13 /* two */ /* three */  } /* four */ from /* five */ "n" /* six */ ;
