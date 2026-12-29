import { Ri, rf } from "./queries";
export declare const d1: {
    a: ({
        q: number;
    })[];
    b: {
        q: number;
    } | undefined;
    c: number;
    d: "q";
    e: readonly ({
        q: number;
    })[];
    f?: {
        q: number;
    };
    g: ({
        q: number;
    });
};
export declare const d2: {
    a: ((x: number) => number)[];
    b: ((x: number) => number) | undefined;
    c: (x: number) => number;
    d: [(x: number) => number, x: (x: number) => number, ...((x: number) => number)[]];
    e: [q?: (x: number) => number];
    f: [(string | number)?];
    g?: (x: number) => number;
};
export declare const d3: {
    a: (string | number)[];
    b: (string | number) | undefined;
    c: (string | number) & {};
    d: "a";
    e: `${"a"}x`;
    f?: string | number;
    g: "a" | 1;
};
export declare const d4: {
    a: typeof import("./queries").pub;
    b: typeof import("./queries").Kp;
    e: typeof import("./queries").Ep;
    f: typeof import("./queries").fp;
    g: typeof import("./queries").Ep.A;
};
export declare const d5: {
    a(x: {
        q: number;
    }): {
        q: number;
    };
    b: (x: {
        q: number;
    }) => (x: number) => number;
    c: new (x: {
        q: number;
    }) => {
        q: number;
    };
    d: Pick<{
        q: number;
    }, "q">;
    e: { [K in "q"]: {
        q: number;
    }[K]; };
    f: Array<{
        q: number;
    }>;
};
export declare const d6: {
    a: number;
    b: {
        q: number;
    };
};
export declare const d10: Ri;
export declare const d11: {
    a: {
        q: number;
    };
};
export declare const d12: {
    m: typeof rf;
};
export declare const d13: {
    z: {
        q: number;
    };
};
export declare const d14: {
    q: number;
} | undefined;
export declare const d15: {
    fn: (x: number) => number;
    a: ((x: number) => number)[];
    b: ((x: number) => number) | undefined;
};
export declare const d16: {
    twice: {
        (x: number): number;
        (x: string): string;
    };
};
export declare const d17: {
    a: {
        q: number;
    };
    b: typeof import("./queries").L1;
    c: import("./queries").L1;
};
export declare const d18: (x: number) => number;
