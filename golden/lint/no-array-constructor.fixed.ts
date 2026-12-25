// rules: @typescript-eslint/no-array-constructor
const a: number[] = [];
let b: string[] | undefined = [ /* nothing */ ];
b = [];
const c: number[] = [];
const d = new Array<number>();
const e = new Array(5);
const f = new Array<number>(5, 0);
function g(): number[] {
	return [];
}
function h(i: number[]) {
	print(i);
}
h([]);
const j: { k: number[] } = { k: [] };
const l: Array<number[]> = [[], []];
const m = new Array<string>;
const n = () => new Map();
const o = new game.Array();
print(a, b, c, d, e, f, g, j, l, m, n, o);
