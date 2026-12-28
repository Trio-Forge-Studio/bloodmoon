// The first to ask for the method of a `Held`, when it is checked with `uses.ts` and before it.
import { Held } from "./held";

export type OfNumber = Held<number>["get"];
export function call(get: OfNumber, held: Held<number>) {
	return held.get === get;
}
