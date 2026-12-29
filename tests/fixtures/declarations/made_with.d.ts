export declare function lit<T>(x: T): {
    made: T;
};
export declare const firsts: ({
    made: string;
} | {
    made: number;
} | {
    made: string[];
} | {
    made: number[];
} | {
    made: boolean[];
} | {
    made: {
        made: number;
    };
} | {
    made: boolean;
} | {
    outer: {
        inner: string;
    };
    list: string[];
} | {
    outer: {
        inner: number;
    };
    list: number[];
} | {
    x: string;
    y: string;
} | {
    x: string;
    y: number;
} | {
    x: number;
    y: string;
} | {
    made: {
        deep: number;
    };
})[];
export declare const lits: ReturnType<typeof lit<string>> | ReturnType<typeof lit<number>> | ReturnType<typeof lit<boolean>>;
export declare const chosen: {
    made: string;
} | {
    made: number;
} | {
    made: boolean;
};
export declare const spreads: {
    a: number;
    made: string;
} | {
    a: number;
    made: number;
};
export declare const deeps: {
    outer: {
        inner: string;
    };
    list: string[];
} | {
    outer: {
        inner: number;
    };
    list: number[];
};
export declare const inners: {
    inner: string;
} | {
    inner: number;
};
export declare const pairs: {
    x: string;
    y: string;
} | {
    x: string;
    y: number;
} | {
    x: number;
    y: string;
};
export declare const wraps: {
    made: string[];
} | {
    made: number[];
} | {
    made: boolean[];
};
export declare const curried: {
    u: string;
    v: string;
} | {
    u: string;
    v: number;
} | {
    u: number;
    v: string;
};
export declare const boxes: {
    shown: string;
} | {
    shown: number;
};
export declare const arrows: {
    made: string;
} | {
    made: number;
};
export declare const twos: {
    made: {
        made: string;
    };
} | {
    made: {
        made: number;
    };
} | {
    made: {
        made: boolean;
    };
};
export declare const nests: {
    made: {
        deep: string;
    };
} | {
    made: {
        deep: number;
    };
};
export declare const deepest: {
    deep: string;
} | {
    deep: number;
};
export declare const seconds: {
    x: string;
    y: string;
} | {
    x: string;
    y: number;
} | {
    x: string;
    y: boolean;
};
type Named = ReturnType<typeof lit<number>> | ReturnType<typeof lit<string>>;
export declare const named: Named | undefined;
export declare const listed: ({
    made: string;
} | {
    made: number;
})[];
export declare function generic<T>(x: T): {
    made: string;
} | {
    made: number;
} | {
    made: T;
};
export declare const from: {
    made: string;
} | {
    made: number;
} | {
    made: boolean;
};
export {};
