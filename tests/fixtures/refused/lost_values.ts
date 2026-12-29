// A value whose type is missing takes type arguments without another word. An `any` that
// somebody wrote does not.
declare const free: any;
// ---
import type Gone from "./nowhere"; declare const p: typeof Gone; p<string>(); p.x<string>(); p()<string>(); new p<string>(); p<string>;
import Gone, { named } from "./nowhere"; Gone<string>(); named<string>(); named.x<string>(); new Gone<string>();
import * as all from "./nowhere"; all<string>(); all.x<string>();
import eq = require("./nowhere"); eq<string>(); eq.x<string>();
import type { T } from "./nowhere"; declare const p: T; p<string>(); declare const q: T[]; q[0]<string>();
declare const p: Nope; p<string>(); p.x.y<string>(); new p<string>();
declare const p: import("./nowhere").X; p<string>();
declare const p: Nope | string; p<string>();
declare const p: { a: Nope; b(): Nope; c: any }; p.a<string>(); p.b()<string>(); p.c<string>();
type Al = Nope; declare const p: (Al); p<string>();
const p = nope; p<string>(); const [q] = nope; q<string>(); const { r } = nope; r<string>();
const p = nope as any; p<string>(); const q = nope!; q<string>(); const r = free; r<string>(); const s = free as Nope; s<string>();
function f(this: void, a: Nope, b = nope, c = free) { a<string>(); b<string>(); c<string>(); }
free<string>(); free.x<string>(); free()<string>(); new free<string>();
