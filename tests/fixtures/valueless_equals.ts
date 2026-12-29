// All a module exports is a namespace that is nothing while running.
namespace X {
	interface A {
		kind: "a";
	}
	interface B {
		kind: "b";
	}
	export type C = A | B;
}
const c: X.C = { kind: "a" };
print(c.kind);
export = X;
