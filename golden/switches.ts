type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number } | { kind: "dot" };
export function area(s: Shape): number {
	switch (s.kind) {
		case "circle":
			return math.pi * s.r ** 2;
		case "square": {
			const side = s.side;
			return side * side;
		}
		default:
			return 0;
	}
}
export function name(n: number) {
	let out = "";
	switch (n) {
		case 0:
		case 1:
			out = "low";
			break;
		case 2:
			out += "two";
		case 3:
			out += "three";
			break;
		default:
			out = "many";
	}
	return out;
}
let k = 0;
switch (k + 1) {
	case 1:
		k++;
	// falls through
	case k++:
		print("b");
}
switch (k) {
	case 1:
		const inner = 2;
		print(inner);
		break;
	case 2:
		print("two");
}
