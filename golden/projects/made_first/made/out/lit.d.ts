export declare function lit<T>(x: T): {
    made: T;
};
export declare function nested<T>(x: T): {
    a: number;
    made: {
        deep: T;
    };
};
export declare function twice<T>(x: T): {
    made: {
        made: T;
    };
};
export declare function both<A, B>(x: A, y: B): {
    x: A;
    y: B;
};
export declare class Box<T> {
    readonly x: T;
    constructor(x: T);
    shown(): {
        made: T;
    };
}
