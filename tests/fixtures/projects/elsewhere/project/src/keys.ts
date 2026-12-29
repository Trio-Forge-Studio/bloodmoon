export const x = 1;
export namespace Ks { export declare const k: unique symbol; export const o = { [k]: 1 }; }
export const o = { [Ks.k]: 1 };
export declare const iter: { [Symbol.iterator]: number };
export { Ks as Other };
