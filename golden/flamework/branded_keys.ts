// Records and maps whose keys are brands: a guard looks at the keys as at the text or number they are.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "text">): unknown;

type UserId = string & { readonly brand: 1 };
type Slot = number & { readonly slot: 1 };
type ItemId = string & { readonly item: 1 };
type Tagged = string & { readonly _nominal_Tagged: unique symbol };
interface Data {
	coins: number;
	scores: Record<UserId, number>;
	names?: Record<Slot, string>;
}
interface Sheet {
	title: string;
	[id: UserId]: string;
}
interface Slots {
	size: number;
	[slot: Slot]: number;
}

export const byText = guard<Record<UserId, number>>();
export const byNumber = guard<Record<Slot, number>>();
export const mapped = guard<{ [K in UserId]: number }>();
export const mappedNumber = guard<{ [K in Slot]?: string }>();
export const signature = guard<{ [id: UserId]: boolean }>();
export const inside = guard<Data>();
export const beside = guard<Sheet>();
export const besideNumber = guard<Slots>();
export const met = guard<{ a: number } & Record<UserId, number>>();
export const map = guard<Map<UserId, number>>();
export const mapNumber = guard<ReadonlyMap<Slot, UserId>>();
export const set = guard<Set<UserId>>();
export const setNumber = guard<Set<Slot>>();
export const partial = guard<Partial<Record<UserId, number>>>();
export const partialNumber = guard<Partial<Record<Slot, number>>>();
export const readonly = guard<Readonly<Record<UserId, number>>>();
export const both = guard<Readonly<Partial<Record<UserId, number>>>>();
export const partialData = guard<Partial<Data>>();
export const readonlySheet = guard<Readonly<Sheet>>();
export const orAll = guard<Record<UserId | "all", number>>();
export const orNone = guard<Record<Slot | 0, number>>();
export const inner = guard<Record<UserId, Record<ItemId, number>>>();
export const innerNumber = guard<Record<UserId, Record<Slot, { count: number }>>>();
export const list = guard<Array<Record<UserId, number>>>();
export const listInside = guard<Record<UserId, Array<Record<Slot, ItemId>>>>();
export const optional = guard<Record<UserId, number> | undefined>();
export const nominal = guard<Record<Tagged, number>>();
export const picked = guard<Pick<Data, "scores">>();
export const without = guard<Omit<Data, "scores">>();
export const text = id<Record<UserId, number>>();
