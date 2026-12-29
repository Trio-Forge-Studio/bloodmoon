// What the parameters of callbacks are when the call around them works its types out. A function
// whose return type is not read yet settles nothing, and a default is read as the context has it.
interface Pipe<T> {
	to<U>(back: (v: T) => U): Pipe<U>;
	get(): T;
}
function pipe<T>(v: T): Pipe<T> {
	return {
		to<U>(back: (v: T) => U) {
			return pipe(back(v));
		},
		get() {
			return v;
		},
	};
}
function take(on: (v: (y: number) => number) => unknown) {
	print(on(undefined!), on(y => y));
}
function takeString(on: (v: (y: string) => number) => unknown) {
	print(on(undefined!), on(y => y.size()));
}
declare function each<S extends object>(spec: { [K in keyof S]: { init: S[K]; on: (v: S[K]) => unknown } }): S;
type Shape = { is: "set"; on: (v: Set<number>) => unknown } | { is: "fun"; on: (v: (y: number) => number) => unknown };
function shape<S extends Shape>(spec: S) {
	print(spec.is);
}

export const added = pipe((y: number) => y)
	.to(v => 1)
	.to(v => v + 1);
export const joined = pipe({ f: () => 1 })
	.to(v => `${v.f()}`)
	.to(v => v + 1)
	.to(v => (v ? v.size() : 0))
	.get();
const p = pipe([() => 1]);
export const tested = p.to(v => v.size()).to(v => (v ? 1 : 2));
const f = (y: number) => y;
export const listed = pipe(f).to(v => [v(1)]).to(v => v.size() + v[0]);

take((v = y => y + 1) => v(1));
take((v = y => (y ? 1 : 2)) => v(1));
takeString((v = y => (y ? y.size() : 0)) => v("a"));
shape({ is: "fun", on: (v = y => (y ? 1 : 2)) => v(1) });
export function unasked() {
	return each({ a: { init: "a", on: (v = "b") => v + 1 }, b: { init: 1, on: (v = 2) => (v ? 1 : 2) } });
}

const alone = (v = (y: number) => y, w = v(1)) => (w ? 1 : 2);
export const called = alone() + alone(y => y + 1);
export const holder = {
	step(by = 1) {
		return by ? by + 1 : 0;
	},
	wide: (v = [1, 2]) => v.size(),
};
print(holder.step(), holder.wide(), called, listed.get(), tested.get(), joined, added.get());
