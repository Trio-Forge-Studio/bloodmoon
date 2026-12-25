// A method that uses only some of the type parameters around it is one type for all it does not use.
import { Flamework } from "@flamework/core";

interface Left {
	left: 1;
}
interface Right {
	right: 1;
}
interface Pair<A, B> {
	first(value: A): void;
	second(value: B): void;
	field: (value: A) => void;
	extra: B;
}
type Pairs = Pair<Left, Right> | Pair<Left, Left>;

export const once = Flamework.createGuard<Pairs["first"]>();
export const twice = Flamework.createGuard<Pairs["second"]>();
export const field = Flamework.createGuard<Pairs["field"]>();
export const all = Flamework.createGuard<{ [K in keyof Pairs]: Pairs[K] }>();
