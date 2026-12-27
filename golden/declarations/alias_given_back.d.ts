export declare function double(x: number): {
    a: number;
    b: {
        c: number;
    }[];
} | undefined;
export type Double = NonNullable<ReturnType<typeof double>>;
export declare function take(d: Double): {
    a: number;
    b: {
        c: number;
    }[];
};
type Later = NonNullable<ReturnType<typeof late>>;
export declare function use(l: Later): {
    a: number;
};
export declare function late(x: number): {
    a: number;
} | undefined;
export declare const it: {
    a: number;
} | undefined;
export declare function either(x: number): {
    a: number;
    b?: undefined;
} | {
    b: number;
    a?: undefined;
} | undefined;
export type Either = NonNullable<ReturnType<typeof either>>;
export declare function pass(e: Either): Either;
interface Named {
    a: 1;
}
type Sure<T> = T & {};
type OfName = NonNullable<Named | undefined>;
type OfList = NonNullable<{
    a: 1;
}[] | undefined>;
type OfTuple = Sure<[1, {
    a: 1;
}] | null>;
type OfLiteral = Sure<{
    c: 1;
} | undefined>;
type Twice = Sure<NonNullable<{
    d: 1;
} | undefined>>;
type Joined = Sure<{
    e: 1;
}> & {
    f: 1;
};
type Texts = NonNullable<"a" | "b" | undefined>;
type Fn = NonNullable<((x: number) => {
    g: 1;
}) | undefined>;
export declare const names: (a: OfName, b: OfList, c: OfTuple, d: OfLiteral, e: Twice, f: Joined, g: Texts, h: Fn) => {
    a: Named;
    b: {
        a: 1;
    }[];
    c: [1, {
        a: 1;
    }];
    d: {
        c: 1;
    };
    e: {
        d: 1;
    };
    f: Joined;
    g: Texts;
    h: (x: number) => {
        g: 1;
    };
};
export {};
