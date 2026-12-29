export declare const Plain: {
    new (at: number): {
        size: number;
        name?: string;
        readonly at: number;
        grow(by: number): void;
    };
};
export declare const Other: {
    new (): {
        kept: number[];
    };
    made: number;
    make(): number;
};
export declare const plain: {
    size: number;
    name?: string;
    readonly at: number;
    grow(by: number): void;
};
export declare function hold<T extends new (...args: never[]) => object>(base: T): {
    base: T;
};
export declare class Base {
    readonly id: number;
    constructor(id: number);
}
declare const Mixed_base: typeof Base & {
    extra: number;
};
export declare class Mixed extends Mixed_base {
    own: number;
}
declare const Generic_base: new (id: number) => Base & {
    list: string[];
};
/** A class of its own. */
export declare class Generic extends Generic_base {
}
export declare function local(): {
    a: number;
    b(c: string): string;
};
export declare function local_class(): {
    new (): {
        a: number;
    };
};
export {};
