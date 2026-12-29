export class First {
	one = 1;
}
export function pick(x: number) {
	if (x > 3) return new First();
	if (x > 2) return "text";
	return 1;
}
