interface Base {
    itself(): this;
}
declare global {
    interface Once extends Base {
        inner: {
            deep: {
                ["in once"]: 1;
                ["word"]: 2;
            };
        };
        both: Base & {
            deep: {
                ["in once"]: 1;
            };
        };
        direct(x: {
            ["in once"]: 1;
        }): void;
    }
    interface Twice extends Base {
        inner: {
            deep: {
                ["in twice"]: 1;
                ["word"]: 2;
                "in quotes": 3;
                ['in single quotes']: 4;
                [-5]: 5;
            };
        };
        both: Base & {
            deep: Base & {
                ["in twice"]: 1;
            };
        };
        either: Base | {
            deep: {
                ["in twice"]: 1;
            };
        };
        list: {
            deep: {
                ["in twice"]: 1;
            }[];
        };
        maybe?: {
            deep?: {
                ["in twice"]: 1;
            };
        };
        readonly fixed: {
            readonly deep: {
                ["in twice"]: 1;
            };
        };
        call: {
            deep: (x: {
                ["in twice"]: 1;
            }) => {
                ["in return"]: 1;
            };
        };
        method: {
            deep(x: {
                ["in twice"]: 1;
            }): void;
        };
        partial: {
            deep: Partial<{
                ["in twice"]: 1;
            }>;
        };
        mapped: {
            deep: {
                [K in "a b" | "c"]: 1;
            };
        };
        named: {
            deep: Named;
            many: Named[];
        };
        tuple: {
            deep: [{
                ["in twice"]: 1;
            }];
        };
        direct(x: {
            ["in twice"]: 1;
        }, y?: Base): {
            ["in return"]: 1;
        };
        plain(x: Base, y?: number): Base;
        generic: {
            deep: <T extends {
                ["in twice"]: 1;
            }>(x: T, ...rest: {
                ["in rest"]: 1;
            }[]) => T;
        };
    }
    interface Twice {
        more: {
            deep: {
                ["in more"]: 1;
            };
        };
    }
    interface Plain {
        inner: {
            deep: {
                ["in plain"]: 1;
            };
        };
    }
    interface Plain {
        more: {
            deep: {
                ["in more"]: 1;
            };
        };
    }
    interface Generic<T> {
        inner: {
            deep: {
                ["in generic"]: 1;
            };
        };
        given: {
            deep: {
                ["in given"]: T;
            };
        };
    }
    interface Generic<T> {
        more: {
            deep: {
                ["in more"]: T[];
            };
        };
    }
    interface Named {
        ["of its own"]: {
            ["in named"]: 1;
        };
    }
}
export declare const onceInner: {
    deep: {
        ["in once"]: 1;
        ["word"]: 2;
    };
};
export declare const onceBoth: Base & {
    deep: {
        ["in once"]: 1;
    };
};
export declare const inner: {
    deep: {
        "in twice": 1;
        word: 2;
        "in quotes": 3;
        "in single quotes": 4;
        "-5": 5;
    };
};
export declare const both: Base & {
    deep: Base & {
        "in twice": 1;
    };
};
export declare const either: Base | {
    deep: {
        "in twice": 1;
    };
};
export declare const list: {
    deep: {
        "in twice": 1;
    }[];
};
export declare const maybe: {
    deep?: {
        "in twice": 1;
    } | undefined;
} | undefined;
export declare const fixed: {
    readonly deep: {
        "in twice": 1;
    };
};
export declare const call: {
    deep: (x: {
        "in twice": 1;
    }) => {
        "in return": 1;
    };
};
export declare const method: {
    deep(x: {
        "in twice": 1;
    }): void;
};
export declare const partial: {
    deep: Partial<{
        "in twice": 1;
    }>;
};
export declare const mapped: {
    deep: {
        "a b": 1;
        c: 1;
    };
};
export declare const named: {
    deep: Named;
    many: Named[];
};
export declare const tuple: {
    deep: [{
        "in twice": 1;
    }];
};
export declare const direct: (x: {
    "in twice": 1;
}, y?: Base) => {
    "in return": 1;
};
export declare const plainly: (x: Base, y?: number) => Base;
export declare const generics: {
    deep: <T extends {
        "in twice": 1;
    }>(x: T, ...rest: {
        "in rest": 1;
    }[]) => T;
};
export declare const onceDirect: (x: {
    ["in once"]: 1;
}) => void;
export declare class Fields {
    [-1]: number;
    ["-2"]: number;
}
export declare const fields: {
    "-1": number;
    "-2": number;
};
export declare const objects: {
    [-1]: number;
};
export declare const more: {
    deep: {
        "in more": 1;
    };
};
export declare const plainInner: {
    deep: {
        ["in plain"]: 1;
    };
};
export declare const plainMore: {
    deep: {
        ["in more"]: 1;
    };
};
export declare const genericInner: {
    deep: {
        "in generic": 1;
    };
};
export declare const genericGiven: {
    deep: {
        "in given": string;
    };
};
export declare const genericMore: {
    deep: {
        "in more": string[];
    };
};
export declare const below: {
    "-1": 1;
    2: 2;
    "-3": 3;
};
export declare const spread: {
    "-1": 1;
    2: 2;
    "-3": 3;
};
export {};
