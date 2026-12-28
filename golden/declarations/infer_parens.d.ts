declare class Box<T> {
    value: T;
}
export declare const a: <U>(x: U) => U extends () => (infer R extends string) ? R : "none";
export declare const b: <U>(x: U) => U extends new () => (infer R extends string) ? R : "none";
export declare const c: <U>(x: U) => U extends () => () => (infer R extends string) ? R : "none";
export declare const d: <U>(x: U) => U extends () => (infer R extends keyof U) ? R : "none";
export declare const e: <U>(x: U) => U extends () => (infer R extends string)[] ? R : "none";
export declare const f: <U>(x: U) => U extends (x: unknown) => x is (infer R extends string) ? R : "none";
export declare const g: <U>(x: U) => U extends (x: infer R extends string) => void ? R : "none";
export declare const h: <U>(x: U) => U extends infer R extends string ? R : "none";
export declare const i: <U>(x: U) => U extends number | infer R extends string ? R : "none";
export declare const j: <U>(x: U) => U extends {
    a: 1;
} & infer R extends string ? R : "none";
export declare const k: <U>(x: U) => U extends (infer R extends string)[] ? R : "none";
export declare const l: <U>(x: U) => U extends [infer R extends string, ...number[]] ? R : "none";
export declare const m: <U>(x: U) => U extends Box<infer R extends string> ? R : "none";
export declare const n: <U>(x: U) => U extends {
    a: () => infer R extends string;
} ? R : "none";
export declare const o: <U>(x: U) => U extends {
    a(x: U): infer R extends string;
} ? R : "none";
export declare const p: <U>(x: U) => U extends (() => infer R extends string)[] ? R : "none";
export declare const q: <U>(x: U) => U extends () => infer R ? R : "none";
export declare const r: <U>(x: U) => U extends infer R extends () => string ? R : "none";
export declare const held: <U>(x: U) => {
    v: U extends () => (infer R extends string) ? R : "none";
    w: (U extends number | infer R_1 extends string ? R_1 : "none")[];
};
export {};
