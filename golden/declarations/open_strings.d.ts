type Name = "a" | (string & {});
export type Shown = "a" | (string & {});
type Open = string & {};
export declare const a: "a" | (string & {});
export declare const b: string & {};
export declare const c: 1 | (number & {});
export declare const d: {} & string;
export declare const e: "ab" | (`a${string}` & {});
export declare const f: (string & {}) | (number & {});
export declare const g: Name;
export declare const h: Shown;
export declare const i: Open;
export declare let j: "a" | (string & {});
export declare let k: Name;
export declare const list: ("a" | (string & {}))[];
export declare const lists: (string & {})[][];
export declare const mixed: string[];
export declare const pair: readonly ["a" | (string & {}), 1];
export declare const object: {
    a: "a" | (string & {});
    b: string & {};
    c: {
        d: 1 | (number & {});
    };
    e: Shown;
    f: Name;
};
export declare const maybe: Name | undefined;
export declare const maybes: Array<Shown | undefined>;
export declare const text: `${string & {}}`;
export declare const both: string;
export declare const either2: string | Open;
export declare const wide: string;
export declare const record: Record<Name, number>;
export declare const partial: Partial<Record<Shown, number>>;
export declare const mapped: { [K in Name]: K; };
export declare const map: Map<Name, Open>;
export declare function first(value: Name, other?: "a" | (string & {})): Name;
export declare function second(): "a" | (string & {});
export declare function third(value: Shown): "a" | {
    value: string & {};
} | (string & {});
export declare const fourth: (value?: string & {}) => string & {};
export declare const fifth: <T extends Name>(value: T) => T[];
export declare const sixth: "b"[];
export declare const narrowed: number | (string & {});
export declare class Holder {
    a: "a" | (string & {});
    b?: Name;
    readonly c: string & {};
    static d: Shown;
    get e(): Name;
    f(value?: Shown): ("a" | (string & {}) | undefined)[];
}
export interface Props {
    name?: Name;
    open: string & {};
    size: 1 | 2 | (number & {});
}
export declare const props: Props;
export declare const name: Name | undefined, opened: string & {}, size: 1 | 2 | (number & {});
export type Keys = keyof Record<Name, 1>;
export declare const keys: Keys;
export declare const without: Exclude<Name, "a">;
export {};
