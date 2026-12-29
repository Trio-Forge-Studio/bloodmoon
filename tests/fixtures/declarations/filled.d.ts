declare function mapped<T>(x: T): {
    [K in keyof T]: T[K][];
};
export declare const c1: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends string ? 1 : 2 : never : never;
export declare const c2: <T>(u: T & {
    a: 1;
}) => T & {
    a: 1;
} extends infer T_1 ? T_1 extends T & {
    a: 1;
} ? T_1 extends string ? 1 : 2 : never : never;
export declare const c3: <U>(u: U) => U extends string ? 1 : 2;
export declare const c4: <U>(u: U & {
    a: 1;
}) => {
    a: U & {
        a: 1;
    } extends infer T ? T extends U & {
        a: 1;
    } ? T extends string ? 1 : 2 : never : never;
    b: U & {
        a: 1;
    } extends infer T_1 ? T_1 extends U & {
        a: 1;
    } ? T_1 extends string ? 1 : 2 : never : never;
    c: U & {
        a: 1;
    } extends infer T_2 ? T_2 extends U & {
        a: 1;
    } ? T_2 extends {
        b: infer V;
    } ? V : T_2 : never : never;
};
export declare const c5: <U>(u: U & {
    a: 1;
}) => [U & {
    a: 1;
}] extends [string] ? 1 : 2;
export declare const c6: <U, V>(u: U & {
    a: 1;
}, v: V) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends V ? V : [T, V] : never : never;
export declare const c7: <T>(u: T & {
    a: 1;
}) => T & {
    a: 1;
} extends infer T_1 ? T_1 extends T & {
    a: 1;
} ? T_1 extends (T & {
    a: 1;
})[] ? (T & {
    a: 1;
})[] : [T_1, (T & {
    a: 1;
})[]] : never : never;
export declare const c8: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends {
    b: infer V;
} ? V : T : never : never;
export declare const c9: <V>(u: V & {
    a: 1;
}) => V & {
    a: 1;
} extends infer T ? T extends V & {
    a: 1;
} ? T extends {
    b: infer V_1;
} ? V_1 : T : never : never;
export declare const c10: <V>(u: V) => V extends {
    b: infer V_1;
} ? V_1 : V;
export declare const c11: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends {
    b: infer V extends string;
} ? { [K in keyof T]: V; } : {
    is: T extends string ? T : 0;
} : never : never;
export declare const c12: <U>(u: U) => {
    a: U extends {
        b: infer V;
    } ? V : U;
    b: U extends {
        b: infer V;
    } ? V : U;
    c: U extends (infer U_1)[] ? U_1 : U;
};
export declare const c13: <U, V>(u: U, v: V) => {
    a: U extends {
        b: infer V_1;
    } ? V_1 : U;
    b: V extends {
        b: infer V_1;
    } ? V_1 : V;
    c: { [K in keyof U]: U[K][]; };
    d: { [K_1 in keyof V]: V[K_1][]; };
};
export declare const m1: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? { [K in keyof T]: T[K][]; } : never;
export declare const m2: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? { readonly [K in keyof T]?: K | undefined; } : never;
export declare const m3: <U extends object>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T extends object ? { [K in keyof T]: K; } : never;
export declare const m4: <U extends {
    a: 1;
}>(u: U) => {
    a: U["a"];
};
export declare const m5: <U extends {
    a: 1;
}, K extends keyof U>(u: U, k: K) => { [P in K]: U[P]; };
export declare const m6: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? { [K in keyof T as `get${K & string}`]: T[K]; } : never;
export declare const m7: <U extends string>(u: U) => { [P in U]: P; };
export declare const m8: <U>(u: U) => {
    a: { [K in keyof U]: U[K][]; };
    b: { [K in keyof U]: U[K][]; };
    c: { readonly [K_1 in keyof U]?: K_1 | undefined; };
};
export declare const m9: <T, K>(u: T & {
    a: 1;
}, k: K) => T & {
    a: 1;
} extends infer T_1 ? { [K_1 in keyof T_1]: T_1[K_1][]; } : never;
export declare const m10: <U, K extends keyof U>(u: U & {
    a: 1;
}, k: K) => { [P in K]: (U & {
    a: 1;
})[P]; };
export declare const m11: <U extends string>(u: U) => { [P in `a${U}`]: P; };
export declare function f1<U>(u: U & {
    a: 1;
}): U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends string ? 1 : 2 : never : never;
export declare function f2<T>(u: T & {
    a: 1;
}, v?: T & {
    a: 1;
} extends infer T_1 ? T_1 extends T & {
    a: 1;
} ? T_1 extends string ? 1 : 2 : never : never, w?: T & {
    a: 1;
} extends infer T_1 ? T_1 extends T & {
    a: 1;
} ? T_1 extends string ? 1 : 2 : never : never): {
    v: T & {
        a: 1;
    } extends infer T_1 ? T_1 extends T & {
        a: 1;
    } ? T_1 extends string ? 1 : 2 : never : never;
    w: T & {
        a: 1;
    } extends infer T_2 ? T_2 extends T & {
        a: 1;
    } ? T_2 extends string ? 1 : 2 : never : never;
    x: T & {
        a: 1;
    } extends infer T_3 ? T_3 extends T & {
        a: 1;
    } ? T_3 extends string ? 1 : 2 : never : never;
};
export declare const nested: <U>(u: U & {
    a: 1;
}) => <T>(t: T & {
    a: 1;
}) => {
    a: U & {
        a: 1;
    } extends infer T_1 ? T_1 extends U & {
        a: 1;
    } ? T_1 extends string ? 1 : 2 : never : never;
    b: T & {
        a: 1;
    } extends infer T_2 ? T_2 extends T & {
        a: 1;
    } ? T_2 extends string ? 1 : 2 : never : never;
};
export declare const o1: <U extends {
    a: 1;
}>(u: U) => { [P in Exclude<keyof U, "a">]: U[P]; };
export declare const o2: <U extends {
    a: 1;
}>(u: U) => Exclude<keyof U, "a"> extends infer T extends keyof U ? { [P in T]: U[P]; } : never;
export type Wide = ReturnType<typeof c1>;
export declare const g1: <W extends {
    b: string;
}>(w: W & {
    a: 1;
}) => W & {
    a: 1;
} extends infer T extends {
    b: T_1;
} ? { [K in keyof T]: T[K]; } : never;
export declare const g2: <U, W extends {
    b: U[];
    c: [U];
}>(u: U, w: W & {
    a: 1;
}) => W & {
    a: 1;
} extends infer T extends {
    b: T_1[];
    c: [T_1];
} ? { [K in keyof T]: T[K]; } : never;
export declare const g3: <U, W extends {
    m(x: U): U;
}>(u: U, w: W & {
    a: 1;
}) => W & {
    a: 1;
} extends infer T extends {
    m(x: T_1): T_1;
} ? { [K in keyof T]: T[K]; } : never;
export declare const g4: <U, W extends (x: U) => void>(u: U, w: W & {
    a: 1;
}) => W & {
    a: 1;
} extends infer T extends (x: T_1) => void ? { [K in keyof T]: T[K]; } : never;
export declare const g5: <U, W extends {
    b: number;
}>(u: U, w: W & {
    a: 1;
}) => W & {
    a: 1;
} extends infer T extends {
    b: number;
} ? { [K in keyof T]: T[K]; } : never;
export declare const g6: <U, V>(u: U & {
    a: 1;
}, v: V) => U & {
    a: 1;
} extends infer T ? { [K in keyof T]: V_1; } : never;
export declare const g7: <U, W>(u: U & {
    a: 1;
}, w: W) => {
    a: U & {
        a: 1;
    } extends infer T ? { [K in keyof T]: V; } : never;
    b: U & {
        a: 1;
    } extends infer T_1 ? { [K_1 in keyof T_1]: V; } : never;
    c: { [K_2 in keyof W]: U & {
        a: 1;
    }; };
};
export declare const g8: <U, W>(u: U & {
    a: 1;
}, w: W) => U & {
    a: 1;
} extends infer T ? { [K in keyof T]: {
    v: V;
    k: K;
    t: T;
}; } : never;
export declare const g9: <U, W>(u: U & {
    a: 1;
}, w: W) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends {
    v: W;
} ? {
    v: W;
    t: T;
} : W : never : never;
export declare const g10: <U, W>(u: U & {
    a: 1;
}, w: W) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends string ? 0 : { [K in keyof T]: W; } : never : never;
export declare const g11: <U, W>(u: U, w: W) => U extends string ? 0 : { [K in keyof U]: W; };
export declare function g12<T, V>(x: T & {
    a: 1;
}, v: V): T & {
    a: 1;
} extends infer T_1 ? T_1 extends T & {
    a: 1;
} ? T_1 extends string ? 0 : { [K in keyof T_1]: V; } : never : never;
export declare const r3: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? { [K in keyof T as (U & {
    a: 1;
})[K] extends string ? K : never]?: T[K] | undefined; } : never;
export declare const r4: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? { [K in keyof T]: { [K_2 in keyof T]: T[K_2]; }; } : never;
export declare const r5: <U, W extends U[]>(u: U, w: W & {
    a: 1;
}) => W & {
    a: 1;
} extends infer T extends U[] ? { [K in keyof T]: T_1; } : never;
export declare const r7: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends string ? T extends "a" ? 1 : 2 : { [K in keyof T]: T[K] extends infer V ? V : 0; } : never : never;
export declare const r8: <U extends {
    a: 1;
}>(u: U) => Exclude<keyof U, "a"> extends infer T extends keyof U ? { [P in T]: Exclude<keyof U, "a"> extends infer T_1 extends keyof U ? { [P_2 in T_1]: U[P_2]; } : never; } : never;
export declare const r10: <U>(u: U) => keyof U extends infer T extends keyof U ? { [P in T]: U[P]; } : never;
export declare const r11: <V>(u: V & {
    a: 1;
}) => V & {
    a: 1;
} extends infer T ? { [K in keyof T]: V_1; } : never;
export declare const r12: <U>(u: U & {
    a: 1;
}) => {
    a: U & {
        a: 1;
    } extends infer T ? { [K in keyof T as (U & {
        a: 1;
    })[K] extends string ? K : never]?: T[K] | undefined; } : never;
    b: U & {
        a: 1;
    } extends infer T_1 ? { [K_1 in keyof T_1]: { [K_3 in keyof T_1]: T_1[K_3]; }; } : never;
};
export declare const r15: <U, K extends keyof U>(u: U, k: K) => U[K] extends infer T ? { [K_1 in keyof T]: T[K_1][]; } : never;
export declare const r16: <U, K extends keyof U>(u: U, k: K) => U[K] extends infer T ? T extends U[K] ? T extends string ? T extends "a" ? 1 : 2 : { [K_1 in keyof T]: T[K_1] extends infer V ? V : 0; } : never : never;
export declare const r17: <U>(u: U & {
    a: 1;
}) => {
    list: ReturnType<typeof mapped<U & {
        a: 1;
    }>>[];
};
export declare const r18: <U>(u: U & {
    a: 1;
}) => {
    list: (U & {
        a: 1;
    } extends infer T ? { [K in keyof T]: T[K][]; } : never)[];
    some: (U & {
        a: 1;
    } extends infer T_1 ? T_1 extends U & {
        a: 1;
    } ? T_1 extends string ? 1 : 2 : never : never)[];
    or: number | (U & {
        a: 1;
    } extends infer T_2 ? { [K in keyof T_2]: T_2[K][]; } : never);
};
export {};
