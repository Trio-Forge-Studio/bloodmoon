// What is `void`, and enums under another name.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

interface Marked {
	readonly __m: 1;
}
type Some<T> = T & {};
type Without<T> = Exclude<T, undefined>;
type Chosen = Exclude<Enum.Axis, undefined>;
type Own = Enum.Axis;

export const isNothing = guard<NonNullable<void>>();
export const isMarkedNothing = guard<void & Marked>();
export const isMarkedList = guard<Map<string, [Marked & void, string?]>>();
export const isNothingOrA = guard<NonNullable<void | "a">>();
export const isNothingOrTrue = guard<Without<true | NonNullable<void>>>();
export const isMaybeNothing = guard<Without<NonNullable<void>> | undefined>();
export const isGiven = guard<Required<{ a?: void; b?: void | 1; c?: string }>>();
export const isLeft = guard<Partial<{ a: void; b: void | 1; c: undefined }>>();

export const isAxis = guard<NonNullable<Enum.Axis>>();
export const isSomeAxis = guard<Some<Enum.Axis>>();
export const isAxes = guard<Array<NonNullable<Enum.Axis | undefined>>>();
export const isAxisOf = guard<{ [K in "a" | "b"]: NonNullable<{ a?: Enum.Axis; b: Enum.Axis }[K]> }>();
export const isOwnAxis = guard<Own>();
export const isWithoutAxis = guard<Without<Enum.Axis | undefined>>();
export const isChosenAxis = guard<Chosen>();
