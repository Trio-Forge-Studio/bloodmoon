import type { Walk } from "./a_walk";
import type { Jump } from "./b_jump";
declare const last: Jump;
declare const f: Walk | Jump;
const x = [f<string>, last];
x[0].nope;
