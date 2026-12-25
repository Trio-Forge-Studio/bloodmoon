// rules: simple-import-sort/imports
// This stays at the top.
import { z } from "./z";
import b from "b";
import "effect-b";
import "effect-a";
import type { T } from "b";
import * as all from "b";
import { named } from "b";
import type U from "b";
import {} from "b";
import a10 from "a10";
import a9 from "a9"; // of a9
import A from "A";
// of up
import up from "..";
import upup from "../..";
import near from "../near";
import here from ".";
import slash from "./";
import scoped from "@scope/a";
import alias from "@/alias";
import tilde from "~/a";
import absolute from "/a";
import under from "./a_b";
import dash from "./a-b";
import plain from "./a/b";
import node from "node:fs";
/* before */ import { y, x } from "x"; /* behind */
/* two
   lines */ import w from "w"; /* one */ /* more
   lines */ import v from "v";

import { default as one, "two-b" as two, "two-a" as three, type four, four as five, four as Four } from "names";

const stop = 1;
import q from "q";
import p from "p";
;
import n from "n"
import m from "m"
;[1].size();

	import l from "l";
	import k from "k";   
import j from "j"; import i from "i";
stop;
import h from "h"; import g from "g"; // of g
stop;
import f from "f"; import e from "e"; /* of
	what follows */ stop;
import c2 from "c2"; // of c2
import c1 from "c1"; stop;
declare module "inner" {
	import d2 from "d2";
	import d1 from "d1";
}
