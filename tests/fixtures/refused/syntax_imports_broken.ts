// `import` and `import("x")` with something else than TypeScript looks for, and `global` without its block.
// Attributes are not here: what TypeScript says of them is of no file.
export {};
// ---
import while = require("dfdf");
import while from "foo";
import type while = require("x");
import type while;
import type await from "x";
import this from "x";
import 5; let q = 1;
import ;
import if (q) b;
import if = N; namespace N {} import while = N;
import var x = 1;
import "./other" while (q) {}
import class A {}
import Foo From './Foo'; export default Foo; // differs: as TypeScript 7.1 judges it
import Foo = From; export default Foo; // differs: as TypeScript 7.1 judges it
import Foo = From; export { Foo }; // differs: as TypeScript 7.1 judges it
import Foo = From; export { Foo as Bar }; // differs: as TypeScript 7.1 judges it
import Foo = From; import Bar = Foo; // differs: as TypeScript 7.1 judges it
import Bar = Foo; import Foo = From;
import Foo = From.X; export default Foo; // differs: as TypeScript 7.1 judges it
export default Foo; import Foo = From; // differs: as TypeScript 7.1 judges it
import Foo = From; export default Foo.x; // differs: as TypeScript 7.1 judges it
import Foo = N.X; namespace N { export let y = 1; } export default Foo;
import Foo = From; const x = 1; export default x;
import Foo = One; import B2 = Two; import C2 = B2; import D2 = Foo; // differs: as TypeScript 7.1 judges it
namespace N { import Foo = From; export import Bar = Foo; } // differs: as TypeScript 7.1 judges it
namespace N { export import Foo = From; } export import Bar = N.Foo; // differs: as TypeScript 7.1 judges it
import Foo = From; namespace N { import Bar = Foo; }
const x = 1; import Foo = x; export default Foo; // differs: as TypeScript 7.1 judges it
let x: import(foo; let y = 1;
let x: import(foo, ; let y = 1;
let x: import(foo, {; let y = 1;
let x: import("./a", {} ); let y = 1;
let x: import();
let x: import( ; let y = 1;
let x: import(1); let y: import(string); let z: import(`q`);
let x: import(1 + 2);
let x: import({ q: foo }); let y: import(foo<bar>);
let x: typeof import(foo).bar; let y: import(foo).bar<baz>;
let x: import("./no").bar<baz>; let y: import("./no"); let z: typeof import("./no").bar<baz>;
let x: import("./a" | "b"); let y: import("./a"[]); let z: import(Array); let w: import("a".b);
@<[[import(obju2c77,
let x = <import(foo,
class C {⏎    global x⏎}
class C { global⏎x }
class C { static global x; y = 1 }
class C { readonly global: string = ""; global = 1; } // differs: as TypeScript 7.1 judges it
class C { global() {} m() { global x } }
class C { declare global x }
global x;
declare global x; declare global; global export; global type; global if;
global.x; let global = 1; global.x;
namespace N { global x } interface I { global x }
namespace N { global { let q1: 1; } } declare namespace M { global { let q2: 1; } }
function f() { global { let q3: 1; } } function g() { declare global { } } { global { } }
