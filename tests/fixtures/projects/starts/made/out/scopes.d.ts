export declare class Holder<T> {
    v: T;
    a(): <T_1>(x: T_1) => T;
    b<T>(x: T): T_1;
    c<T>(x: T): {
        v: T_1;
        x: T;
        z: T_1;
    };
    d<T>(x: T): <T_1>(y: T_1) => readonly [T, T_1, T_2];
    e<T, U extends T>(x: T, y?: T, z?: T_1): {
        x: T;
        y: T;
        z: T_1;
    };
}
export declare function make<T>(x: T): {
    new (): {
        p: T;
        q<T_1>(y: T_1): {
            x: T;
            y: T_1;
        };
    };
};
