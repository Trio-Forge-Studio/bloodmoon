export function area(w: number) { return w * area.scale; }
area.scale = 2;
area.class = "a";
export namespace Inner {
	export function deep(): void {}
	deep.at = { a: 1 };
}
export function both(a: string): string;
export function both(a: number): number;
export function both(a: unknown) { return a as never; }
both.kind = area;
export default function whole() {}
whole.one = 1;
