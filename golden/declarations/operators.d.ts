type Ro<T> = {
    readonly [K in keyof T]: T[K];
};
type Rec<K extends string, V> = {
    [P in K]: V;
};
type Pk<T, K extends keyof T> = {
    [P in K]: T[P];
};
export declare const a1: [a: number, b?: string | undefined], a2: [number, ...string[]], a3: readonly [number, (string | undefined)?], a4: [x: number, ...rest: (string | number)[]], l: (readonly [number, (string | undefined)?])[];
export declare const c1: {
    readonly a: 1;
    readonly b: "x";
    readonly c: readonly [1, 2];
}, c2: readonly [1, "a", {
    readonly d: true;
}], c3: readonly [1, 2];
export declare function get<T, K extends keyof T>(o: T, k: K): T[K];
export declare function keys<T extends object>(o: T, k: keyof T): keyof T;
export declare const d1: {
    readonly a: number;
    b?: string;
}, d2: {
    f(x: number): void;
}, d3: (x: number) => string, d4: ((x: number) => string)[], d5: {
    lit: {
        readonly a: number;
        b?: string;
    };
    fn: (x: number) => string;
};
export declare const e1: object | undefined;
interface Obj {
    a: number;
    b: string;
}
export declare const f1: Partial<Obj>, f3: Ro<{
    a: number;
}>, f4: Rec<string, number>, f5: Pk<Obj, "a">;
type Mine<T> = {
    [K in keyof T]?: T[K];
};
type Both = Obj & {
    c: number;
};
export declare const g1: Mine<Obj>, g2: Both, g3: {
    b: Both;
};
export declare const conf: {
    speed: number;
    name: "x";
    list: readonly ["a", "b"];
};
export declare const same: {
    readonly a: 1;
    readonly b: "x";
    readonly c: readonly [1, 2];
};
export {};
