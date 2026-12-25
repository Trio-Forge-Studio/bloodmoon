export declare const x = 1;
export declare namespace Ks {
    const k: unique symbol;
    const o: {
        [k]: number;
    };
}
export declare const o: {
    [Ks.k]: number;
};
export declare const iter: {
    [Symbol.iterator]: number;
};
export { Ks as Other };
