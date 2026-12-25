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
export declare const kept: {
    a: {
        b: {
            c: {
                idiv: /*elided*/ any;
                readonly _nominal_Number: /*elided*/ any;
            };
        };
    };
    named: {
        in: /*elided*/ any;
    };
};
