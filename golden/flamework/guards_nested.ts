import { Flamework } from "@flamework/core";

// TypeScript looks at a member with all that is written in it before the next one, so "apple" comes first.
interface Kept {
	basket: { fruit: "apple" | "fig" };
	last: "fig" | "apple";
}
export const isKept = Flamework.createGuard<Kept>();

// An interface that is declared later has its turn later: "red" comes first.
interface Painted {
	inside: Inside;
	outside: "red" | "blue";
}
interface Inside {
	color: "blue" | "red";
}
export const isPainted = Flamework.createGuard<Painted>();

// Holding the members against an index signature looks into them as well.
interface Listed {
	[key: string]: { size: string } | string;
	first: { size: "tiny" | "huge" };
	second: "huge" | "tiny";
}
export const isListed = Flamework.createGuard<Listed>();

// But for one that takes anything: "new" comes first.
interface Loose {
	[key: string]: unknown;
	first: { age: "old" | "new" };
	second: "new" | "old";
}
export const isLoose = Flamework.createGuard<Loose>();

// So it goes with what an interface extends.
interface Base {
	inner: { side: string };
}
interface Extended extends Base {
	inner: { side: "left" | "right" };
	other: "right" | "left";
}
export const isExtended = Flamework.createGuard<Extended>();
