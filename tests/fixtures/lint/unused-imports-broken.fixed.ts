// rules: unused-imports/no-unused-imports
// fixes differ: ESLint writes `import afrom`, and lets a line go on in the next one when the import between them goes.
import afrom "c";
import dfrom "c";
declare function use(...args: Array<unknown>): unknown;
export const f = use(a, d)
(use as () => void)()
use()
[1].size()
use()
use()
