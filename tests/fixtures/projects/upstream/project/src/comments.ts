// A licence that is apart from what follows.

// About the import.
import type { UserId } from "./ids";
/** About a type. */
type Y = 5;
// About an interface.
interface Shape {
	// inside
	x: number;
}
// Above a declared one.
declare const shape: Shape;
/** An overload. */
export function over(x: number): void;
// Another overload.
export function over(x: string): void;
// The function itself.
export function over(x: unknown) {
	// Only a type here.
	type Local = string;
	// The end.
}

// Apart from the type below it.

type Z = Y;
// Above a type list.
export type { Z };
// Above a namespace of types.
namespace Kinds {
	// In it.
	export type A = 1;
}
// Above a const enum.
const enum Quiet {
	A,
}
// Above an empty statement.
;
// Above a call.
over(Quiet.A);
{
	// In a block.
	interface Hidden {}
}
// Last of all.
