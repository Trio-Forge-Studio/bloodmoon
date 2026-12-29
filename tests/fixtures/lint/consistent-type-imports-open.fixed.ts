// rules: @typescript-eslint/consistent-type-imports
// fixes differ: a comment would take the rest of the line with it, and words would grow together.
import type A // of A from "a";
import { b } from "a";
import type { D } from "b";
import cfrom "b";
import type Efrom "c";
type All = [A, D, E];
export const all = [b, c];
