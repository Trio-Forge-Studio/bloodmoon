// A serializer writes the fields of a message one after the other, in the order of the description
// that a macro gives it. Another order than stock's reads the numbers and instances of one side of a
// game as others on the other side.
type Many<T> = T & {
    _flamework_macro_many: T;
};
type Tagged<T, Name extends string> = T & {
    readonly [K in Name as `_${K}`]?: never;
};
type u8 = Tagged<number, "u8">;
type u12 = Tagged<number, "u12">;
type u16 = Tagged<number, "u16">;
type Packed<T> = T & {
    readonly _packed?: [
        T
    ];
};
type Nominal<K> = K extends `_nominal_${string}` ? true : never;
type IsUnion<T, U = T> = true extends (T extends T ? (U extends T ? never : true) : never) ? true : false;
type Fields<T> = {
    [K in keyof T]-?: [
        K,
        Described<T[K]>
    ];
}[keyof T][];
type Described<T> = [
    "_packed",
    T
] extends [
    keyof T,
    {
        readonly _packed?: [
            infer V
        ];
    }
] ? [
    "packed",
    Described<V>
] : undefined extends T ? [
    "optional",
    Described<NonNullable<T>>
] : [
    T
] extends [
    {
        readonly _u8?: never;
    }
] ? [
    "u8"
] : [
    T
] extends [
    {
        readonly _u12?: never;
    }
] ? [
    "u12"
] : [
    T
] extends [
    {
        readonly _u16?: never;
    }
] ? [
    "u16"
] : [
    T
] extends [
    number
] ? [
    "f32"
] : [
    T
] extends [
    string
] ? [
    "string"
] : true extends Nominal<keyof T> ? [
    "blob"
] : IsUnion<T> extends true ? [
    "union",
    (T extends T ? Described<T> : never)[]
] : [
    "object",
    Fields<T>
];
/** @metadata macro */
function describe<T>(meta?: Many<Described<T>>) {
    return meta;
}
// The fields of this class get their types from the constructor.
class Animator {
    private readonly humanoid;
    private readonly owner;
    private slot;
    constructor(model: Model & {
        Humanoid: Humanoid;
    }, owner: Player) {
        this.humanoid = model.Humanoid;
        this.owner = owner;
        this.slot = 1;
    }
    show() {
        this.slot += 1;
        print(this.humanoid.Health, this.owner.Name, this.slot);
    }
}
print(Animator);
// These make the names of fields in an order that no message has.
const seen = { target: 1, critical: 2, amount: 3 };
for (const [name, value] of pairs(seen))
    print(name, value);
interface Hit {
    readonly toolID: u12;
    readonly humanoid: Humanoid;
    readonly amount: u16;
    readonly owner: Player;
    readonly critical: u8;
    readonly target: BasePart;
}
interface Sender {
    readonly player: Player;
    readonly tick: u16;
}
interface Placed {
    readonly parent: Folder;
    readonly slot: u8;
    readonly model: Model;
    readonly cost: u16;
}
type Healed = {
    readonly amount: u8;
    readonly humanoid: Humanoid;
    readonly by?: Player;
    readonly at: number;
};
print(describe<Packed<Hit>>([
    "packed" as never,
    [
        "object" as never,
        [
            [
                "target" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "critical" as never,
                [
                    "u8" as never
                ] as never
            ] as never,
            [
                "amount" as never,
                [
                    "u16" as never
                ] as never
            ] as never,
            [
                "toolID" as never,
                [
                    "u12" as never
                ] as never
            ] as never,
            [
                "humanoid" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "owner" as never,
                [
                    "blob" as never
                ] as never
            ] as never
        ] as never
    ] as never
] as never));
print(describe<Packed<Sender & Hit>>([
    "packed" as never,
    [
        "object" as never,
        [
            [
                "target" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "critical" as never,
                [
                    "u8" as never
                ] as never
            ] as never,
            [
                "amount" as never,
                [
                    "u16" as never
                ] as never
            ] as never,
            [
                "toolID" as never,
                [
                    "u12" as never
                ] as never
            ] as never,
            [
                "humanoid" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "owner" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "player" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "tick" as never,
                [
                    "u16" as never
                ] as never
            ] as never
        ] as never
    ] as never
] as never));
print(describe<Packed<Placed & Sender & {
    readonly owner: Player;
    readonly angle: u8;
}>>([
    "packed" as never,
    [
        "object" as never,
        [
            [
                "owner" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "player" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "tick" as never,
                [
                    "u16" as never
                ] as never
            ] as never,
            [
                "parent" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "slot" as never,
                [
                    "u8" as never
                ] as never
            ] as never,
            [
                "model" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "cost" as never,
                [
                    "u16" as never
                ] as never
            ] as never,
            [
                "angle" as never,
                [
                    "u8" as never
                ] as never
            ] as never
        ] as never
    ] as never
] as never));
print(describe<Packed<Healed | Placed>>([
    "packed" as never,
    [
        "union" as never,
        [
            [
                "object" as never,
                [
                    [
                        "parent" as never,
                        [
                            "blob" as never
                        ] as never
                    ] as never,
                    [
                        "slot" as never,
                        [
                            "u8" as never
                        ] as never
                    ] as never,
                    [
                        "model" as never,
                        [
                            "blob" as never
                        ] as never
                    ] as never,
                    [
                        "cost" as never,
                        [
                            "u16" as never
                        ] as never
                    ] as never
                ] as never
            ] as never,
            [
                "object" as never,
                [
                    [
                        "humanoid" as never,
                        [
                            "blob" as never
                        ] as never
                    ] as never,
                    [
                        "amount" as never,
                        [
                            "u8" as never
                        ] as never
                    ] as never,
                    [
                        "by" as never,
                        [
                            "optional" as never,
                            [
                                "blob" as never
                            ] as never
                        ] as never
                    ] as never,
                    [
                        "at" as never,
                        [
                            "f32" as never
                        ] as never
                    ] as never
                ] as never
            ] as never
        ] as never
    ] as never
] as never));
print(describe<Packed<{
    readonly slot: u8;
    readonly what: Healed | (Placed & Sender);
    readonly tool: Tool;
}>>([
    "packed" as never,
    [
        "object" as never,
        [
            [
                "slot" as never,
                [
                    "u8" as never
                ] as never
            ] as never,
            [
                "what" as never,
                [
                    "union" as never,
                    [
                        [
                            "object" as never,
                            [
                                [
                                    "humanoid" as never,
                                    [
                                        "blob" as never
                                    ] as never
                                ] as never,
                                [
                                    "amount" as never,
                                    [
                                        "u8" as never
                                    ] as never
                                ] as never,
                                [
                                    "by" as never,
                                    [
                                        "optional" as never,
                                        [
                                            "blob" as never
                                        ] as never
                                    ] as never
                                ] as never,
                                [
                                    "at" as never,
                                    [
                                        "f32" as never
                                    ] as never
                                ] as never
                            ] as never
                        ] as never,
                        [
                            "object" as never,
                            [
                                [
                                    "player" as never,
                                    [
                                        "blob" as never
                                    ] as never
                                ] as never,
                                [
                                    "tick" as never,
                                    [
                                        "u16" as never
                                    ] as never
                                ] as never,
                                [
                                    "parent" as never,
                                    [
                                        "blob" as never
                                    ] as never
                                ] as never,
                                [
                                    "slot" as never,
                                    [
                                        "u8" as never
                                    ] as never
                                ] as never,
                                [
                                    "model" as never,
                                    [
                                        "blob" as never
                                    ] as never
                                ] as never,
                                [
                                    "cost" as never,
                                    [
                                        "u16" as never
                                    ] as never
                                ] as never
                            ] as never
                        ] as never
                    ] as never
                ] as never
            ] as never,
            [
                "tool" as never,
                [
                    "blob" as never
                ] as never
            ] as never
        ] as never
    ] as never
] as never));
print(describe<Packed<Omit<Hit, "critical"> & Pick<Placed, "model" | "cost">>>([
    "packed" as never,
    [
        "object" as never,
        [
            [
                "target" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "amount" as never,
                [
                    "u16" as never
                ] as never
            ] as never,
            [
                "toolID" as never,
                [
                    "u12" as never
                ] as never
            ] as never,
            [
                "humanoid" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "owner" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "model" as never,
                [
                    "blob" as never
                ] as never
            ] as never,
            [
                "cost" as never,
                [
                    "u16" as never
                ] as never
            ] as never
        ] as never
    ] as never
] as never));
/** What the messages of a game look like to a library: all of them in one type. */
interface Messages {
    readonly damage: Packed<{
        readonly toolID: u12;
        readonly humanoid: Humanoid;
    }>;
    readonly swap: Packed<{
        readonly target: Player;
        readonly owner: Player;
        readonly amount: u8;
        readonly slot: u8;
    }>;
    readonly place: Packed<Placed>;
}
/** @metadata macro */
function messages<T>(meta?: Many<{
    [K in keyof T]: Described<T[K]>;
}>) {
    return meta;
}
print(messages<Messages>({ "damage": [
        "packed" as never,
        [
            "object" as never,
            [
                [
                    "toolID" as never,
                    [
                        "u12" as never
                    ] as never
                ] as never,
                [
                    "humanoid" as never,
                    [
                        "blob" as never
                    ] as never
                ] as never
            ] as never
        ] as never
    ] as never, "swap": [
        "packed" as never,
        [
            "object" as never,
            [
                [
                    "target" as never,
                    [
                        "blob" as never
                    ] as never
                ] as never,
                [
                    "owner" as never,
                    [
                        "blob" as never
                    ] as never
                ] as never,
                [
                    "slot" as never,
                    [
                        "u8" as never
                    ] as never
                ] as never,
                [
                    "amount" as never,
                    [
                        "u8" as never
                    ] as never
                ] as never
            ] as never
        ] as never
    ] as never, "place": [
        "packed" as never,
        [
            "object" as never,
            [
                [
                    "parent" as never,
                    [
                        "blob" as never
                    ] as never
                ] as never,
                [
                    "slot" as never,
                    [
                        "u8" as never
                    ] as never
                ] as never,
                [
                    "model" as never,
                    [
                        "blob" as never
                    ] as never
                ] as never,
                [
                    "cost" as never,
                    [
                        "u16" as never
                    ] as never
                ] as never
            ] as never
        ] as never
    ] as never } as never));
