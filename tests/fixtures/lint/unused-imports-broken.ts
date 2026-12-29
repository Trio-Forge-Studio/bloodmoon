// rules: unused-imports/no-unused-imports
// fixes differ: ESLint writes `import afrom`, and lets a line go on in the next one when the import between them goes.
import a, { b }from "c";
import d, { e, }from "c";
declare function use(...args: Array<unknown>): unknown;
export const f = use(a, d)
import g from "c"
(use as () => void)()
use()
import h from "c";
[1].size()
use()
import i from "c"
use()
