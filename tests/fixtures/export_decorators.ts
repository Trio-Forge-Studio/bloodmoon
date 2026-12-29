// Decorators after `export`, and generic functions as the first type argument.
const seen: string[] = [];
function mark(name: string) {
	return (_: unknown) => {
		seen.push(name);
	};
}
export
@mark("a")
@mark("b")
abstract class A {
	static made = 1;
}
export @mark("c") class C extends A {}
@mark("d")
export class D {}

function on<T>(value: T) {
	return value;
}
const same = on<<T>(x: T) => T>((x) => x);
const all = new Map<<T>(x: T) => T, string>();
all.set(same, "same");
const shifted = 1 << 2;
const list: Array<<T>(x: T) => T> = [same];

print(seen.join(","), A.made, new C() !== undefined, new D() !== undefined);
print(same(3), all.get(same), shifted, list.size());
