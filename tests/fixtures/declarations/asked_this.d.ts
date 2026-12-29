interface Owner {
    name: string;
}
export declare const short: {
    there(this: void, value: number): number;
};
export declare function inside(): {
    pair: {
        there(this: void, value: number): number;
    };
    n: number;
};
export declare function filled<T extends defined>(): {
    pair: {
        there(this: void, value: T): T[];
        back(this: void, value: T[]): T;
    };
    n: number;
};
export declare const arrow: {
    there: (this: void, value: number) => number;
};
export declare const bare: {
    there(this: void): number;
};
export declare const typed: {
    there(this: void, value: number): number;
};
export declare const said: {
    there(this: void, value: number): number;
};
export declare const wrapped: () => {
    there(this: void, value: number): number;
};
export declare const owned: {
    get(this: Owner, by: number): string;
};
export declare const given: {
    there(this: void, value: number): number;
};
export declare const givenArrow: {
    there: (this: void, value: number) => number;
};
export declare const givenFunction: {
    there: (this: void, value: number) => number;
};
export declare const alone: (this: void, value: number) => number;
export declare const none: () => number;
export declare const plain: {
    there(value: number): number;
};
export {};
