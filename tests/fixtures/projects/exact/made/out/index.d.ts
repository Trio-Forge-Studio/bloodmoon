export interface Settings {
    color?: string;
    size?: number | undefined;
    on: boolean;
    nested?: {
        deep?: string;
    };
}
export declare const plain: Settings;
export declare const full: Settings;
export type Needed = Required<Settings>;
export type Loose = Partial<Settings>;
export declare const needed: Needed;
export declare const color: string;
export declare const size: number | undefined;
export declare function pick<T, K extends keyof T>(from: T, key: K): T[K];
export type At = Settings["color"];
export declare const at: At;
export type Row = [name: string, age?: number, more?: string | undefined];
export declare const row: Row;
export declare const row2: Row;
export declare const row3: number | undefined;
export declare class Holder {
    param?: string | undefined;
    field?: string;
    constructor(param?: string | undefined);
    method(arg?: number): number | undefined;
}
export declare const anon: (s: {
    a?: string;
    b?: () => void;
}) => {
    a?: string;
    b?: () => void;
};
export declare const anon_out: {
    a?: string;
    b?: () => void;
};
export declare const map: {
    [k: string]: string;
};
export declare function same<T>(a: {
    v?: T;
}, b: {
    v?: T;
}): T | undefined;
export declare const got: number | undefined;
export type Maps = {
    [K in keyof Settings]: Settings[K];
};
export type Minus = {
    [K in keyof Settings]-?: Settings[K];
};
export type Plus = {
    [K in keyof Settings]+?: Settings[K];
};
export declare const maps: Maps;
export declare const back: Settings;
export declare const m: Plus;
export declare const shown: {
    maps: Maps;
    m: Plus;
};
export declare const w: Record<string, unknown>;
