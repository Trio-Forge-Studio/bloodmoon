// rules: @typescript-eslint/no-array-constructor
const a: number[] = new Array();
let b: string[] | undefined = new Array( /* nothing */ );
b = new Array;
const c: number[] = new (Array)();
const d = new Array<number>();
const e = new Array(5);
const f = new Array<number>(5, 0);
function g(): number[] {
	return new Array();
}
function h(i: number[]) {
	print(i);
}
h(new Array());
const j: { k: number[] } = { k: new Array() };
const l: Array<number[]> = [new Array(), []];
const m = new Array<string>;
const n = () => new Map();
const o = new game.Array();
print(a, b, c, d, e, f, g, j, l, m, n, o);
