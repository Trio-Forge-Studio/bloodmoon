// `f<string>` lists its members by the files they are declared in, whichever was read first.
import type { Jump } from "./b_jump";
import type { Walk } from "./a_walk";
declare const f: Jump | Walk;
const x = f<string>;
x.nope;
