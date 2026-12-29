// Properties whose names begin with `@@` are fields like all others.
export class Machine {
	"@@xstate/typegen" = 1;
	static "@@count" = 2;
	"@@step"(by: number) {
		return this["@@xstate/typegen"] + by;
	}
}
export function run() {
	const m = new Machine();
	const all = { "@@a": m["@@step"](1), b: Machine["@@count"] };
	const { "@@a": first, ...rest } = all;
	return `${first} ${rest.b} ${all["@@a"]}`;
}
