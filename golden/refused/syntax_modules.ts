export {};
// ---
import ;
import a;
import a from;
import a from b;
import { a from "b";
import { a b } from "c";
import { a, , b } from "c";
import { a as } from "c";
import { a as 1 } from "c";
import { 1 } from "c";
import { "a" } from "c";
import { if } from "c";
import { a as if } from "c";
import * from "c";
import * as from "c";
import * a from "c";
import a, from "c";
import a, b from "c";
import a { b } from "c";
import type from;
import type a, { b } from "c"; // differs: the message or its place
import type { type a } from "c"; // differs: the message or its place
import { type } from ;
import { a } "c";
import { a };
import "a" "b";
import a = ;
import a = require;
import a = require(;
import a = require(b);
import a = require("b";
import a = b.;
import a b from "c";
export ;
export a;
export { a;
export { a b };
export { a as };
export { , };
export { 1 };
export { "a" }; // differs: the message or its place
export { a as if };
export { if };
export *;
export * from;
export * from a;
export * as from "a";
export * as 1 from "a";
export default;
export default ;
export default const a = 1;
export default let a;
export default enum E { }
export default 1 2;
export = ;
export 1;
export export const a = 1;
export const a = ;
export function { }
export function () { }
export class { }
export type; // differs: the message or its place
export type { a;
export type A;
export import a from "b";
export declare;
export async;
declare export const a: number;
declare declare const a: number;
async function* f( { }
async let a; // differs: the message or its place
async function f() { for await (const a of) { } }
namespace { }
namespace A
namespace A { const a = ; }
namespace A { const a = 1
namespace A. { }
namespace A.1 { }
namespace A b { }
namespace 1 { }
namespace "a" { } // differs: the message or its place
module "a" { } // differs: the message or its place
module "a"; // differs: the message or its place
declare module { } // differs: the message or its place
declare module "own-1" { const b = ; } // differs: the message or its place
declare module "own-2" { const b: number b; } // differs: the message or its place
declare module a.b
declare global
declare global { const leaked: ; }
global { } // differs: the message or its place
if (true) { import a from "b"; }
if (true) { export const a = 1; }
if (true) { export { a }; }
if (true) { namespace A { } } // differs: the message or its place
if (true) { export default 1; }
function f() { export const a = 1; }
function f() { import "a"; }
import a from "b"⏎import { c from "d";⏎const e = ;
