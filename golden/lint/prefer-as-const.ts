// rules: @typescript-eslint/prefer-as-const
declare function use(...args: Array<unknown>): number;

export const a: "a" = "a";
export let b: 1 = 1, c: true = true, d: 1 = 1 as 1;
use("a" as "a", 'a' as 'a', 2 as 2, false as false, <"b">"b", <3>3);
use(("a") as "a", (("a" as "a")), use("a" as "a") as number);
use(1.0 as 1.0, 0x10 as 0x10, "\u0061" as "\u0061");
let [e]: "a" = "a";

class Holder {
	public one: "a" = "a";
	static readonly two: 2 = 2;
	private three = "a" as "a";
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
