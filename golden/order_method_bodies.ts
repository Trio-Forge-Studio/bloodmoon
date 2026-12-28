// Methods whose type comes from their body stand in a union by what the class was given, not by which one was seen first.
class Held<T> {
	constructor(public value: T) {}
	get() {
		return this.value;
	}
}

export type NumberFirst = Held<number>["get"];
export const early: NumberFirst | undefined = undefined;

type Either = Held<string>["get"] | Held<number>["get"];
type Got = ReturnType<UnionToIntersection<Either>>;

function tell(got: Got) {
	return got ? "something" : "nothing";
}

print(tell(1), tell(0));
