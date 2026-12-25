// rules: @typescript-eslint/no-inferrable-types
let a: number = 1, b: string = "b", c: boolean = true, d : number = -1, e: (number) = (2), f: string = `f`, g: string = `${a}`;
let h: number = + 1, i: boolean = !a, l: symbol = Symbol("l");
const j: undefined = undefined, k: undefined = void 0, m: null = null, ii: string = `${a}`;
let n: number /* n */ = 1, o /* o */ : /* o */ number = 1, p: number=1, q:string="q", r: symbol = Symbol?.("r"), s: boolean = false;
export function one(a: number = 1, b?: string, c: string = "c", ...d: Array<number>) {}
export const two = (a: boolean = !b, { b }: { b: number } = { b: 1 }) => a, three = function (a: number = 1) {};
for (let t: number = 0; t < 1; t++) {}

export class Holder {
	four: number = 1;
	private static five: string = "five"
	public six: boolean = !1;
	"seven": number = -1; ["eight"]: number = 1;
	accessor nine: number = 1;
	constructor(ten: number = 1, public eleven: number = 1, private readonly twelve: string = "twelve") {}
	thirteen(a: number = 1): number { return a; }
	set fourteen(a: number) {}
	static { let a: number = 1; }
}
export const object = { fifteen(a: number = 1) {}, sixteen: (a: string = "") => a };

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
