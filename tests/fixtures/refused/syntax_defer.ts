export {};
// ---
import defer * as ns from "./b"; print(ns);
import defer x from "./b"; print(x);
import defer { Players } from "./b"; print(Players);
import defer x, { Players } from "./b"; print(x, Players);
import defer from "./b"; print(defer);
import defer, { Players } from "./b"; print(defer, Players);
import defer, * as s from "./b"; print(defer, s);
import defer = require("./b"); print(defer);
import defer from from "./b"; print(from);
import defer x = require("./b"); print(x);
import defer * as ns from "./c"; print(ns);
import defer { Nothing } from "./b"; print(Nothing);
import defer * as ns from "./b"; print(ns.Nothing);
import defer * as ns from "./b"; const ns = 1; // differs: Bloodmoon says that the module is missing, though nothing reads the name
{ import defer * as ns from "./b"; } // differs: as TypeScript 7.1 judges it
export import defer * as ns from "./b"; print(ns);
import /* a */ defer /* b */ * as ns from "./b"; print(ns);
import defer⏎* as ns⏎from "./b"; print(ns);
import defer {} from "./b"; // differs: Bloodmoon says that the module is missing, though nothing reads the name
import defer type { Players } from "./b"; print(Players);
import type defer from "./b"; let a: defer;
import type defer * as ns from "./b";
import defer * as ns from "./b"; let a: string = 1; // differs: Bloodmoon says that the module is missing, though nothing reads the name
import defer * from "./b";
import defer
import defer 1 from "./b";
import defer = 1;
import defer, from "./b";
import defer x "./b";
import defer * as ns from b;
