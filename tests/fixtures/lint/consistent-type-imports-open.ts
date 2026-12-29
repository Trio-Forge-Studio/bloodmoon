// rules: @typescript-eslint/consistent-type-imports
// fixes differ: a comment would take the rest of the line with it, and words would grow together.
import A // of A
	, { b } from "a";
import c, { D }from "b";
import E, {}from "c";
type All = [A, D, E];
export const all = [b, c];
