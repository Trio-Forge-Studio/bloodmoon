// An interface that extends a tuple of Luau, and that only the type of a function names. No expression has it.
// known: what E is built on is only read for the types of expressions
import type { E } from "./b";
export function read(): E { return undefined!; }
