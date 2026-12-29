// What stands where the path of a module belongs, as when an import is typed above other code.
export {};
declare const known: string;
// ---
import a from⏎class { m(): this }
import defer⏎class B { m(): this; x: Missing }
import a from⏎function f(x: Missing) { return x; }
import { a } from⏎class B<T extends Missing> { m(): this { return 1; } } a;
import * as a from (class { m(): this { return 1; } }); a.b;
export * from⏎class { m(): this }
export { a } from⏎class { m(): this }
export * as a from () => { class { m(): this } };
import a from known; a;
import a from missing; a;
import a from known + "b"; a;
import { a } from `./x`; a;
import⏎class { m(): this }
import a from { b: 1, get c(): this { return 1; } }; a;
import a from⏎const b = 1; b;
