// Functions whose parameters a call learns from what is around them: intersections with a type
// parameter, conditional types, and overloads named by numbers.
interface Props {
	children?: (items: { x: number }) => string;
}

function draw<T extends Props>(i: { props: Readonly<T> & Readonly<{ children?: {} }> }) {
	const children = (i.props as Props).children;
	return children ? children({ x: 2 }) : "none";
}

function named<T extends Props>(props: T & { key?: string }) {
	return `${props.key ?? "no key"}:${props.children?.({ x: 3 }) ?? "none"}`;
}

type Parts<P> = P extends { part: infer C } ? C[] : never;

function each<P extends { part: (n: number) => string }>(whole: P, parts: Parts<P>) {
	const out = [whole.part(1)];
	for (const part of parts as Array<(n: number) => string>) out.push(part(out.size() + 1));
	return out;
}

type Defs = { readonly [P in number]: (...args: any[]) => any };
type Keys<T extends Defs> = Extract<keyof T, number>;
type Params<T extends Defs> = Parameters<{ [P in Keys<T>]: T[P] }[Keys<T>]>;

function over<T extends Defs>(defs: T) {
	return {
		bind: (ask: { [P in Keys<T>]: (args: Params<T>) => boolean }) => {
			const asked = ask as unknown as Record<number, (args: unknown[]) => boolean>;
			return [asked[0](["a", 1]), asked[1](["a", true, 1])];
		},
	};
}

function kept<T>(x: T) {
	return x;
}

export function run() {
	const one: () => 1 = kept(() => 1);
	const deep: () => () => "s" = kept(() => () => "s");
	return [
		draw({ props: { children: ({ x }) => `${x + 1}` } }),
		draw({ props: { children: (i) => `${i.x * 10}` } }),
		named({ children: (i) => `${i.x + 1}`, key: "k" }),
		named({ children: ({ x }) => `${x - 1}` }),
		...each({ part: (n: number) => `${n}` }, [(n) => `${n + 10}`, (n) => `${n * 2}`]),
		over({
			0(a: string, b: number) {
				return a;
			},
			1(a: string, c: boolean, b: number) {
				return a;
			},
		}).bind({ 0: ([a, b]) => a === "a" && b === 1, 1: ([, b, c]) => b === true && c === 1 }),
		one(),
		deep()(),
	];
}
