// What a macro can ask for besides guards.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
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
declare function many<T>(meta?: Many<{
    id: Generic<T, "id">;
    both: [
        Generic<T, "text">,
        Caller<"line">
    ];
    fixed: "yes";
    three: 3;
    no: false;
}>): void;
/** @metadata macro */
declare function given<T>(value: T, meta?: string | Generic<T, "id">): void;
id<Thing>("macros@Thing" as never);
id<string>("$p:string" as never);
id<"lit">("$ps:lit" as never);
id<12>("$pn:12" as never);
id<{
    a: string;
}>("macros@$p:error" as never);
id<string[]>("@rbxts/compiler-types:types/Array@Array" as never);
id<() => void>("macros@$p:error" as never);
id<boolean>("$p:boolean" as never);
text<Thing>("Thing" as never);
text<string | undefined>("string | undefined" as never);
text<{
    a: number;
    b?: string;
}>("{ a: number; b?: string | undefined; }" as never);
print(line(42 as never));
where("here", 1 as never, 13 as never, "where(\"here\")" as never);
where("there", 2 as never, 25 as never, "where(\"there\", undefined)" as never);
many<Thing>({ "id": "macros@Thing" as never, "both": [
        "Thing" as never,
        45 as never
    ] as never, "fixed": "yes" as never, "three": 3 as never, "no": false as never } as never);
const thing: Thing = { size: 1 };
given(thing, "macros@Thing" as never);
given(thing, "explicit");
given(id<Thing>(), "$p:string" as never);
