// Holes in the patterns of parameters.
export function f([, a]: number[], [b, , c]: number[], [, , d]: number[], [[, e], { g: [, h] }]: [number[], { g: number[] }], [, ...i]: number[]) { return a + b + c + d + e + h + i.size(); }
export const g = ([, a]: number[]) => a;
export class K { m([ , a]: number[]) { return a; } }
export function h([
	,
	a,
]: number[]) { return a; }
