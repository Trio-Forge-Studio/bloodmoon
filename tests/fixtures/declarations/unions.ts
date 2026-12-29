export class First {
	one = 1;
}
export class Second {
	two = 2;
}
export enum Kind {
	Low,
	Mid,
	High,
}
declare const flag: boolean;
export const classes = flag ? new First() : new Second();
export const texts = flag ? "x-one" : "x-two";
export function pick(x: number) {
	if (x > 3) return new First();
	if (x > 2) return "text";
	if (x > 1) return undefined;
	return "other";
}
export function kinds(x: number) {
	if (x > 1) return Kind.Low;
	return Kind.High;
}
export function every(x: number) {
	if (x > 1) return Kind.Low;
	if (x > 2) return Kind.Mid;
	return x > 3 ? Kind.High : new Second();
}
export function made(x: number) {
	return x > 1 ? new First() : (y: number) => y;
}
export const held = new Map<string, First | Second>();
export const list = [new First(), new Second()];
