export declare const a: (x: Array<1>, ...y: [x: "y", "z"?]) => 1[];
export declare const b: (...x: [1, ...Array<2>]) => [1, ...2[]];
export declare function c(...x: [1, ...y: 2[], 3]): void;
export declare const d: (...x: []) => number;
export declare const e: (...[a, b]: [Array<1>, b?: 2]) => 1[];
export declare const f: (...x: [1, 2?]) => void;
export declare const g: <T extends unknown[]>(...x: [1, ...T]) => [1, ...T];
export declare const h: (...[a, ...b]: [1, 2, 3?]) => 1;
export declare const i: (...[a, , c]: [1, 2, 3?, ...4[]]) => 1;
export declare const j: (...x: [y: 1, y: 2, y?: 3]) => [y: 1, y: 2, y?: 3 | undefined];
export declare const k: {
    a: (x: Array<1>, x: "y", y_1?: "z" | undefined) => 1[];
    b: (x_0: 1, ...x: 2[]) => [1, ...2[]];
    c: typeof c;
    m(this: string, x_0: 1[], x_1?: 2 | undefined): void;
};
export declare const l: (...x: [1, 2] | [3]) => [1, 2] | [3];
export interface M {
    m(...x: [1, k: 2]): void;
    f: (...x: [1, k: 2]) => void;
}
export declare function n(call: (...x: [1, 2]) => void): (...x: [1, 2]) => void;
