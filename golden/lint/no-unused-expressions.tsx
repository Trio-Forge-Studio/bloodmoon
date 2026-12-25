// rules: @typescript-eslint/no-unused-expressions
"use strict";
declare const a: boolean;
declare let b: number;
declare const box: { x?: { y: number; f?: () => number } };
declare function use(...args: Array<unknown>): number;
declare function tag(texts: TemplateStringsArray): number;

"a";
a;
0;
true;
undefined;
use;
use(1);
new Set();
a && use(1);
a || use(1);
a ?? use(1);
a ? use(1) : use(2);
a, use(1);
use(1), use(2);
b = 1;
b += 1;
b++;
--b;
!use(1);
-b;
typeof b;
void use(1);
delete box.x;
box.x;
box["x"];
box.x?.y;
box.x?.f?.();
box.x!.f!();
box.x!;
(use(1));
(a);
[a];
[use(1)];
({ a });
`a`;
`a${b}`;
tag`a`;
b === 1;
b as unknown;
use(1) as unknown;
(use(1))!;
(b as number)!;
use<number>;
b satisfies number;
(() => use(1));
(() => use(1))();
(function () {});
(class {});
/a/;
function f() { "use strict"; "b"; a; "c"; }
const g = () => { "b"; };
{ "d"; }
if (a) "e"; else b;
async function h() { await use(1); (await use(1)); }
function* i() { yield 1; }
namespace Space { "f"; a; }
use(f, g, h, i, Space);
import("./a");
export {};
