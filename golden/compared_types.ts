// Types that TypeScript finds the same, or lets through, when it compares what waits for a type parameter.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

class Held {
	a?: string;
}

const optional: [
	Same<{ a?: string }, { a?: string | undefined }>,
	Same<{ a?: { b?: string } }, { a?: { b?: string | undefined } }>,
	Same<Partial<{ a: string }>, { a?: string | undefined }>,
	Same<{ [K in keyof Held]: Held[K] }, { a?: string | undefined }>,
	Same<{ a?: never }, { a?: undefined }>,
	Same<[a?: string], [a?: string | undefined]>,
] = [true, true, true, true, true, true];
const apart: [
	Same<{ a: string | undefined }, { a?: string }>,
	Same<{ a?: string }, { a?: string | number }>,
	Same<{ a?: string }, { readonly a?: string }>,
] = [false, false, false];

// The bound of `Collect<F, F>` leads back to itself, so its parameters are those of any function.
type Collect<F, Result> = Result & F extends (arg: infer _) => infer R ? Collect<F, F> | (() => R) : never;

function pipe<F extends (...args: any) => unknown>(args: Parameters<Collect<F, unknown>>, f: F) {
	f(...args);
}

// `A<T>` does not fit the bound of `B`, which TypeScript does not see: it is still working out how `A`
// changes with `T`.
class A<T = number> {
	value!: T;
	child!: InstanceType<typeof A.B<A<T>>>;

	static B = class B<T extends A = A> {
		parent!: T;
	};
}

print(optional, apart, pipe, new A());

export {};
