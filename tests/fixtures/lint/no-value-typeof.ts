declare const value: unknown;
print(typeof value);
print(typeof (value), (typeof value)!, typeof value as string);
if (typeof value === "string" && typeof
	value !== "number") print(typeof typeof value);
const f = (v: unknown) => typeof v;
print(`${typeof f}`, [typeof f(1)], { kind: typeof f });
switch (typeof value) {
	case "string":
}
// These ask for a type.
export type Of = typeof f;
export type Called = ReturnType<typeof f>;
export let same: typeof value;
export type Far = typeof import("./no-value-typeof");
print(typeOf(value), typeIs(value, "string"));
print(!value, -1, void 0);
const o = { typeof: 1 };
print(o.typeof);
