// rules: @typescript-eslint/no-unused-vars ["all"]
import { used } from "a";
import { left } from "a";
/* eslint @typescript-eslint/no-unused-vars: ["warn", { "varsIgnorePattern": "^left$", "args": "after-used", "argsIgnorePattern": "^ig" }] */
const other = used;
export function f(ig: number, rest: number) {}
