declare class Base {
    n: number;
}
declare class Gen<T> extends Base {
    t?: T;
}
declare const A_base: {
    new (...args: any[]): {
        mixed: number;
        n: number;
    };
} & typeof Base;
export declare class A extends A_base {
}
declare const B_base: {
    new (...args: any[]): {
        mixed: number;
        n: number;
    };
} & typeof Gen;
export declare class B extends B_base<number> {
    own: number;
}
declare const C_base: {
    new (...args: any[]): {
        second: string;
        n: number;
    };
    made: number;
} & {
    new (...args: any[]): {
        mixed: number;
        n: number;
    };
} & typeof Base;
export declare class C extends C_base {
}
export declare const d: {
    new (...args: any[]): {
        mixed: number;
        n: number;
    };
} & {
    new (): Gen<string>;
};
export declare const e: {
    new (...args: any[]): {
        mixed: number;
        n: number;
    };
} & {
    new (): {
        n: number;
    };
};
export declare const f: () => {
    new (...args: any[]): {
        second: string;
        n: number;
    };
    made: number;
} & typeof Base;
export declare function g<T extends new (...args: any[]) => Base>(B: T): {
    new (...args: any[]): {
        mixed: number;
        n: number;
    };
} & {
    new (...args: any[]): {
        second: string;
        n: number;
    };
    made: number;
} & T;
export {};
