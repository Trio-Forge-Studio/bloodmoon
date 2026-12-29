// A cast around what is written lets it be read-only.
export class Counter {
	readonly count = 0;
	readonly names: readonly string[] = [];
	readonly kind: "a" | "b" = "a";

	step() {
		(this.count as number) = this.count + 1;
		(this.count as number) += 2;
		(this.count as number)++;
		(this.names as string[]) = ["x"];
		(this.kind as string as "b") = "b";
		[this.count as number] = [this.count * 2];
		return `${this.count} ${this.names.size()} ${this.kind}`;
	}
}
export function pass<A extends unknown[]>(call: (...args: A) => number, ...args: unknown[]) {
	return call(...(args as never));
}
export const stepped = new Counter().step();
export const passed = pass((a: number, b: number) => a + b, 1, 2);
