// The identifiers of types that are mapped, or have no name of their own.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;

export interface Alpha {
	hp: number;
	inner: { deep: string };
}
type Mine<T> = { [K in keyof T]: [T[K]] };
type Mapped = { [K in "a" | "b"]: K };
type Boxed<T> = { value: T };
type Keyed<K extends string> = { [P in K]: number };
interface Holder {
	mapped: { [K in "x"]: number };
	loose: { [key: string]: number };
}

print(id<Partial<Alpha>>(), id<Readonly<Alpha>>(), id<Required<Alpha>>());
print(id<Pick<Alpha, "hp">>(), id<Omit<Alpha, "hp">>());
print(id<Record<"a" | "b", number>>(), id<Record<string, number>>(), id<Partial<Record<string, number>>>());
print(id<Mine<Alpha>>(), id<Mapped>(), id<Keyed<"one">>(), id<Mine<Boxed<number>>>());
print(id<Holder["mapped"]>(), id<Holder["loose"]>());

// Those over an array are an array, and those over a union one for each member.
print(id<Readonly<Array<number>>>(), id<Partial<number>>());

// Those that are not mapped.
print(id<Boxed<number>>(), id<Alpha["inner"]>(), id<{ hp: number }>());
print(id<{ [key: string]: number }>(), id<{ [key: number]: Alpha }>());
print(id<new () => Alpha>(), id<() => void>());

const alpha: Alpha = { hp: 1, inner: { deep: "a" } };
const plain = { alpha, more: 1 };
const partial: Partial<Alpha> = {};
print(id<typeof alpha>(), id<typeof plain>(), id<typeof partial>(), id<typeof plain.alpha.inner>());

function within<T extends Partial<Alpha>>(value: T) {
	print(value, id<{ [K in keyof T]: number }>(), id<Mine<T>>());
}
within(partial);
