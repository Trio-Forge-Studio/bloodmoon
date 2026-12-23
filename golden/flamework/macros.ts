// What a macro can ask for besides guards.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Caller<M> {
	_flamework_macro_caller: M;
}
interface Many<T> {
	_flamework_macro_many: T;
}

interface Thing {
	size: number;
}

/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
/** @metadata macro */
declare function text<T>(meta?: Generic<T, "text">): string;
/** @metadata macro */
declare function line(meta?: Caller<"line">): number;
/** @metadata macro */
declare function where(name: string, column?: Caller<"character">, width?: Caller<"width">, code?: Caller<"text">): void;
/** @metadata macro */
declare function many<T>(
	meta?: Many<{ id: Generic<T, "id">; both: [Generic<T, "text">, Caller<"line">]; fixed: "yes"; three: 3; no: false }>,
): void;
/** @metadata macro */
declare function given<T>(value: T, meta?: string | Generic<T, "id">): void;

id<Thing>();
id<string>();
id<"lit">();
id<12>();
id<{ a: string }>();
id<string[]>();
id<() => void>();
id<boolean>();
text<Thing>();
text<string | undefined>();
text<{ a: number; b?: string }>();
print(line());
where("here");
	where("there", undefined);
many<Thing>();
const thing: Thing = { size: 1 };
given(thing);
given(thing, "explicit");
given(id<Thing>());
