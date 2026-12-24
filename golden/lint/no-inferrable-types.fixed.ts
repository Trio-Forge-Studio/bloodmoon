// rules: @typescript-eslint/no-inferrable-types
let a = 1, b = "b", c = true, d  = -1, e = (2), f = `f`, g = `${a}`;
let h = + 1, i = !a, l = Symbol("l");
const j = undefined, k = void 0, m = null, ii = `${a}`;
let n /* n */ = 1, o /* o */  = 1, p=1, q="q", r = Symbol?.("r"), s = false;
export function one(a = 1, b?: string, c = "c", ...d: Array<number>) {}
export const two = (a = !b, { b }: { b: number } = { b: 1 }) => a, three = function (a = 1) {};
for (let t = 0; t < 1; t++) {}

export class Holder {
	four = 1;
	private static five = "five"
	public six = !1;
	"seven" = -1; ["eight"] = 1;
	accessor nine = 1;
	constructor(ten = 1, public eleven = 1, private readonly twelve = "twelve") {}
	thirteen(a = 1): number { return a; }
	set fourteen(a: number) {}
	static { let a = 1; }
}
export const object = { fifteen(a = 1) {}, sixteen: (a = "") => a };

// Read only, open, or not a literal of that type.
export class Other {
	readonly one: number = 1;
	static readonly two: string = "two";
	three?: number = 1;
	four: number;
	five = 5;
	six: number = this.five;
	constructor(a: number) { this.four = a; }
}
let u: number | string = 1, v: unknown = 1, w: 1 = 1, x: number = a + 1, y: string = b, z: boolean = !!a && c, aa: number = "1" as never;
let bb: any = 1, cc: Array<number> = [], dd: number = ~1, ee: boolean = a > 1, ff: string | undefined = undefined, gg: number = (1 as number), hh: object = {};
declare function over(a?: number): void;
type Sig = (a?: number) => void;
export { d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, u, v, w, x, y, z, aa, bb, cc, dd, ee, ff, gg, hh, ii, over, Sig };
