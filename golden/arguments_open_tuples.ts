// A tuple that goes on, spread among the arguments of a call.
function first(a: number, ...rest: number[]) {
	return a + rest.size();
}
function whole(...all: [number, ...number[]]) {
	return all.size();
}
function pick(a: string): string;
function pick(a: number, ...rest: number[]): number;
function pick(a: string | number, ...rest: number[]) {
	return typeIs(a, "number") ? ((a + rest.size()) as never) : ("text" as never);
}
function head<T extends [number, ...number[]]>(...list: T) {
	return math.max(...list);
}
const open: [number, ...number[]] = [4, 5, 6];
const pair: [number, number] = [7, 8];
print(first(...open), first(...pair), first(1, ...open), whole(...open), whole(...pair), whole(1, ...open));
print(pick(...open), pick(...pair), math.max(...open), math.max(...pair), math.min(1, ...open), head(9, 2));
export {};
