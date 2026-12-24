// Enums beside other enums and literals: their order is that in which TypeScript met them.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;

type Early = Late | "early" | 7;
enum Late {
	A = 7,
	B = 8,
}
enum First {
	X = "x",
	Y = "y",
}
enum Second {
	X = "x",
	Z = 1 << 2,
}
type Both = Second | First;
interface Holder {
	state: Third | "none";
	other?: Fourth | First.Y | 3;
}
enum Third {
	One,
	Two,
}
const enum Fourth {
	Five = 5,
	Six,
}
const used: Fifth = "fifth" as never;
enum Fifth {
	A = "a",
	B = "b",
}
type Tagged = { kind: Sixth.A; more: "a" } | { kind: Sixth.B; more: Fifth };
enum Sixth {
	A,
	B,
}
function pick(value: Seventh | "seven" | Sixth) {
	return value === "seven" ? Seventh.K : value;
}
enum Seventh {
	J = "j",
	K = "k",
}

guard<Early>();
guard<Both>();
guard<Holder>();
guard<Third | Fourth>();
guard<Fourth | Third>();
guard<Fifth | "z" | First>();
guard<Tagged>();
guard<Sixth | Seventh | undefined>();
guard<Seventh.J | Sixth.B | "j" | boolean>();
guard<"x" | First | Second.Z | 4>();
print(used, pick(Seventh.J));
