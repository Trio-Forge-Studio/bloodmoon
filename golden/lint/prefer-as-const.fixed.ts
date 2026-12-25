// rules: @typescript-eslint/prefer-as-const
declare function use(...args: Array<unknown>): number;

export const a: "a" = "a";
export let b: 1 = 1, c: true = true, d: 1 = 1 as const;
use("a" as const, 'a' as const, 2 as const, false as const, <const>"b", <const>3);
use(("a") as const, (("a" as const)), use("a" as const) as number);
use(1.0 as const, 0x10 as const, "\u0061" as const);
let [e]: "a" = "a";

class Holder {
	public one: "a" = "a";
	static readonly two: 2 = 2;
	private three = "a" as const;
	four: "a";
	accessor five: "a" = "a";
	["six"]: true = (true);
	constructor(seven: "a" = "a") {
		this.four = "a";
		use(seven, this.three);
	}
}

// Another text, or no literal.
use("a" as 'a', "a" as "b" | "a", "a" as string, 1.0 as 1, 0x10 as 16, "a" as const, "a" satisfies "a");
use(null as null, undefined as undefined, -1 as -1, `a` as `a`, "a" as `a`, [1] as [1], "a" as "a" | "b");
let f: 1.0 = 1, g: "a" = 'a', h: -1 = -1, i: null = null, j: "a", k = "a";
const over = (l: "a" = "a", { m }: { m: "a" } = { m: "a" }) => use(l, m);
for (let n: 1 = 1; n > 1; ) use(n);
export type Known = { o: "a" };
use(b, c, d, e, f, g, h, i, j!, k, over, Holder);
