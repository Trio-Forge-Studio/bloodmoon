// rules: @typescript-eslint/prefer-as-const
// fixes differ: `(const)` is no const assertion, and `asconst` is no word
declare function use(...args: Array<unknown>): number;

use("a" as ("a"), <((1))>1);
use("a" as"a", "a" as"a"as string);
export let a: ("a") = "a";
