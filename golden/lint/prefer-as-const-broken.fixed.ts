// rules: @typescript-eslint/prefer-as-const
// fixes differ: `(const)` is no const assertion, and `asconst` is no word
declare function use(...args: Array<unknown>): number;

use("a" as (const), <((const))>1);
use("a" asconst, "a" asconstas string);
export let a: ("a") = "a";
