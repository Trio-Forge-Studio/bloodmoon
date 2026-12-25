export declare const looped: {
    next?: {
        next?: /*elided*/ any;
        kids: /*elided*/ any;
        name: /*elided*/ any;
    };
    kids: {
        next?: /*elided*/ any;
        kids: /*elided*/ any;
        name: /*elided*/ any;
    }[];
    name: {
        byte: /*elided*/ any;
        find: /*elided*/ any;
        format: /*elided*/ any;
        gmatch: /*elided*/ any;
        gsub: /*elided*/ any;
        lower: /*elided*/ any;
        match: /*elided*/ any;
        rep: /*elided*/ any;
        reverse: /*elided*/ any;
        split: /*elided*/ any;
        sub: /*elided*/ any;
        upper: /*elided*/ any;
        readonly _nominal_String: /*elided*/ any;
        size: /*elided*/ any;
        [Symbol.iterator]: /*elided*/ any;
    };
};
export declare const deep: {
    a: {
        b: {
            c: {
                d: /*elided*/ any;
            };
        };
    };
};
export declare const opened: {
    a?: string;
    b: string;
    readonly c?: {
        d?: number;
    };
};
export declare const member: string;
export declare const spread: {
    a?: string;
    b: string;
    c?: {
        d?: number;
    };
};
export declare const kinds: {
    f: () => 5;
    g: number[];
    h: {
        i: {
            j: number;
        };
    };
};
export type Mapped = {
    [K in keyof typeof opened]: typeof opened[K];
};
export type Undone = typeof spread;
export declare const picked: Pick<typeof opened, "a" | "b">;
export declare const whole: {
    first?: {
        v: string;
    } | undefined;
    second?: string | undefined;
    readonly third: number | undefined;
    run?: (() => void) | undefined;
};
export declare const parts: {
    first: {
        v: string;
    };
    second: string;
    readonly third: number;
    run: () => void;
};
