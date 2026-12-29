// rules: simple-import-sort/imports
// This stays at the top.
import "effect-b";
import "effect-a";

import node from "node:fs";

import scoped from "@scope/a";
import A from "A";
import a9 from "a9"; // of a9
import a10 from "a10";
import type U from "b";
import type { T } from "b";
import * as all from "b";
import b from "b";
import { named } from "b";
import {} from "b";
import { default as one, four as five, four as Four,type four, "two-a" as three, "two-b" as two } from "names";
/* more
   lines */ import v from "v";
/* two
   lines */ import w from "w"; /* one */ 
/* before */ import { x,y } from "x"; /* behind */

import absolute from "/a";
import alias from "@/alias";
import tilde from "~/a";

import upup from "../..";
// of up
import up from "..";
import near from "../near";
import here from ".";
import slash from "./";
import plain from "./a/b";
import under from "./a_b";
import dash from "./a-b";
import { z } from "./z";

const stop = 1;
import p from "p";
import q from "q";
;
import m from "m"
import n from "n"
;[1].size();

import i from "i";
import j from "j"; 
	import k from "k";   
	import l from "l";
stop;
import g from "g"; // of g
import h from "h"; 
stop;
import e from "e"; 
import f from "f"; /* of
	what follows */ stop;
import c1 from "c1"; 
import c2 from "c2"; // of c2
stop;
declare module "inner" {
	import d1 from "d1";
	import d2 from "d2";
}
