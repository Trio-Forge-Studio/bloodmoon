// Spreading a tuple whose end is open, into parameters and what is past them.
type Next<I extends unknown[]> = (name: string | undefined, ...args: I) => void;
type Ware<I extends unknown[]> = (go: Next<I>, event: string) => Next<I>;
export const log: Ware<[text: string, ...rest: string[]]> = (go, event) => {
	print(event);
	return (name, ...args) => go(name, ...args);
};
export function direct(f: (a: string, ...rest: string[]) => void, args: [string, ...string[]], list: string[]) {
	f(...args);
	f("a", ...args);
	f("a", ...list);
}
export function both(f: (a: string, b?: string | number, ...rest: number[]) => void, args: [string, ...number[]]) {
	f(...args);
}
