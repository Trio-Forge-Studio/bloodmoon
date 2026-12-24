export function all(x: number): string | undefined {
	if (x > 1) return "a";
	return undefined;
}
export function none(x: number) {
	if (x > 1) return;
	print(x);
}
export function maybe(x: number): void {
	if (x > 1) return print(x);
}
export function never(x: number) {
	if (x > 1) return x;
	error("no");
}
export function whole(x: "a" | "b") {
	switch (x) {
		case "a":
			return 1;
		case "b":
			return 2;
	}
}
export function falls(x: number) {
	switch (x) {
		case 1:
		case 2:
			print(x);
			break;
		case 3: {
			return 1;
		}
		case 4:
			error("no");
		case 5:
			print("last");
	}
	return 2;
}
export abstract class Base {
	abstract one(): number;
	two() {
		return 2;
	}
	static three = 3;
	protected four = 4;
}
export class Derived extends Base {
	one() {
		return 1;
	}
	override two() {
		return 3;
	}
	static override three = 4;
	five = 5;
	constructor(protected override four = 5) {
		super();
	}
}
interface Named {
	[key: string]: number;
	known: number;
}
export function read(x: Named) {
	return x.known + x["other"];
}
