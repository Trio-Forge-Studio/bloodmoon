export declare const box: {
    readonly inner: number;
    wrap(): {
        readonly inner: /*elided*/ any;
        wrap(): {
            readonly inner: /*elided*/ any;
            wrap(): {
                readonly inner: /*elided*/ any;
                wrap(): {
                    readonly inner: /*elided*/ any;
                    wrap(): {
                        readonly inner: /*elided*/ any;
                        wrap(): {
                            readonly inner: /*elided*/ any;
                            wrap(): {
                                readonly inner: /*elided*/ any;
                                wrap(): {
                                    readonly inner: /*elided*/ any;
                                    wrap(): {
                                        readonly inner: /*elided*/ any;
                                        wrap(): {
                                            readonly inner: /*elided*/ any;
                                            wrap(): /*elided*/ any;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const list: {
    items: [string, {
        items: [string[], {
            items: [string[][], {
                items: [string[][][], {
                    items: [string[][][][], {
                        items: [string[][][][][], {
                            items: [string[][][][][][], {
                                items: [string[][][][][][][], {
                                    items: [string[][][][][][][][], {
                                        items: [string[][][][][][][][][], {
                                            items: [string[][][][][][][][][][], /*elided*/ any];
                                            one: string[][][][][][][][][][];
                                        }];
                                        one: string[][][][][][][][][];
                                    }];
                                    one: string[][][][][][][][];
                                }];
                                one: string[][][][][][][];
                            }];
                            one: string[][][][][][];
                        }];
                        one: string[][][][][];
                    }];
                    one: string[][][][];
                }];
                one: string[][][];
            }];
            one: string[][];
        }];
        one: string[];
    }];
    one: string;
};
export declare const nest: {
    v: string;
    n: {
        of: {
            v: string[];
            n: {
                of: {
                    v: string[][];
                    n: {
                        of: {
                            v: string[][][];
                            n: {
                                of: {
                                    v: string[][][][];
                                    n: {
                                        of: {
                                            v: string[][][][][];
                                            n: {
                                                of: {
                                                    v: string[][][][][][];
                                                    n: {
                                                        of: {
                                                            v: string[][][][][][][];
                                                            n: {
                                                                of: {
                                                                    v: string[][][][][][][][];
                                                                    n: {
                                                                        of: {
                                                                            v: string[][][][][][][][][];
                                                                            n: {
                                                                                of: {
                                                                                    v: string[][][][][][][][][][];
                                                                                    n: {
                                                                                        of: /*elided*/ any;
                                                                                        t: string[][][][][][][][][][];
                                                                                    };
                                                                                };
                                                                                t: string[][][][][][][][][];
                                                                            };
                                                                        };
                                                                        t: string[][][][][][][][];
                                                                    };
                                                                };
                                                                t: string[][][][][][][];
                                                            };
                                                        };
                                                        t: string[][][][][][];
                                                    };
                                                };
                                                t: string[][][][][];
                                            };
                                        };
                                        t: string[][][][];
                                    };
                                };
                                t: string[][][];
                            };
                        };
                        t: string[][];
                    };
                };
                t: string[];
            };
        };
        t: string;
    };
};
export declare const call: (x: string) => (x: string[]) => (x: string[][]) => (x: string[][][]) => (x: string[][][][]) => (x: string[][][][][]) => (x: string[][][][][][]) => (x: string[][][][][][][]) => (x: string[][][][][][][][]) => (x: string[][][][][][][][][]) => (x: string[][][][][][][][][][]) => /*elided*/ any;
export declare const self: {
    new <T>(): {
        v: T;
        self: {
            v: T[];
            self: {
                v: T[][];
                self: {
                    v: T[][][];
                    self: {
                        v: T[][][][];
                        self: {
                            v: T[][][][][];
                            self: {
                                v: T[][][][][][];
                                self: {
                                    v: T[][][][][][][];
                                    self: {
                                        v: T[][][][][][][][];
                                        self: {
                                            v: T[][][][][][][][][];
                                            self: {
                                                v: T[][][][][][][][][][];
                                                self: /*elided*/ any;
                                                kind: /*elided*/ any;
                                            };
                                            kind: /*elided*/ any;
                                        };
                                        kind: /*elided*/ any;
                                    };
                                    kind: /*elided*/ any;
                                };
                                kind: /*elided*/ any;
                            };
                            kind: /*elided*/ any;
                        };
                        kind: /*elided*/ any;
                    };
                    kind: /*elided*/ any;
                };
                kind: /*elided*/ any;
            };
            kind: /*elided*/ any;
        };
        kind: /*elided*/ any;
    };
    of: number;
};
export declare const choice: <T>(v: T) => T extends string ? {
    y: {
        n: {
            n: {
                n: {
                    n: {
                        n: {
                            n: {
                                n: {
                                    n: {
                                        n: {
                                            n: {
                                                n: /*elided*/ any;
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    v: T;
} : {
    n: {
        n: {
            n: {
                n: {
                    n: {
                        n: {
                            n: {
                                n: {
                                    n: {
                                        n: {
                                            n: /*elided*/ any;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const value: {
    value: number;
    list(): {
        value: number[];
        list(): {
            value: number[][];
            list(): {
                value: number[][][];
                list(): {
                    value: number[][][][];
                    list(): {
                        value: number[][][][][];
                        list(): {
                            value: number[][][][][][];
                            list(): {
                                value: number[][][][][][][];
                                list(): {
                                    value: number[][][][][][][][];
                                    list(): {
                                        value: number[][][][][][][][][];
                                        list(): {
                                            value: number[][][][][][][][][][];
                                            list(): /*elided*/ any;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const pair: {
    a: {
        second: {
            first: /*elided*/ any;
            two: number;
        };
        one: number;
    };
    b: {
        first: {
            second: /*elided*/ any;
            one: number;
        };
        two: number;
    };
    again: {
        c: {
            second: {
                first: /*elided*/ any;
                two: number;
            };
            one: number;
        };
    };
};
export declare function first(): {
    second: {
        first: /*elided*/ any;
        two: number;
    };
    one: number;
};
