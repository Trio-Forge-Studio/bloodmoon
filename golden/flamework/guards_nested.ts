// The order that a guard has the literals of a union in, with a macro of its own.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

// TypeScript looks at a member with all that is written in it before the next one, so "apple" comes first.
interface Kept {
	basket: { fruit: "apple" | "fig" };
	last: "fig" | "apple";
}
export const isKept = guard<Kept>();

// An interface that is declared later has its turn later: "red" comes first.
interface Painted {
	inside: Inside;
	outside: "red" | "blue";
}
interface Inside {
	color: "blue" | "red";
}
export const isPainted = guard<Painted>();

// Holding the members against an index signature looks into them as well.
interface Listed {
	[key: string]: { size: string } | string;
	first: { size: "tiny" | "huge" };
	second: "huge" | "tiny";
}
export const isListed = guard<Listed>();

// But for one that takes anything: "new" comes first.
interface Loose {
	[key: string]: unknown;
	first: { age: "old" | "new" };
	second: "new" | "old";
}
export const isLoose = guard<Loose>();

// So it goes with what an interface extends.
interface Base {
	inner: { side: string };
}
interface Extended extends Base {
	inner: { side: "left" | "right" };
	other: "right" | "left";
}
export const isExtended = guard<Extended>();
