type Check<T> = (value: unknown) => value is T;
type Named = {
    name: string;
} & {
    [index in number | string]: unknown;
};
interface NamedConstructor {
    new (): Named;
    readonly kind: "named";
}
declare const Named: NamedConstructor;
export declare const named: Named;
export declare const list: Named[];
export declare class Holder {
    readonly named: Named;
    protected guards: Map<string, Check<unknown>[]>;
    checks: Set<Check<number>>;
    readonly nested: Map<Check<Check<string>>, Check<string | number>[]>;
    pairs: Map<string, [Check<string>, Check<number>]>;
    maybe: Map<string, Check<string> | undefined>;
}
export declare function checks(): Check<string>;
export declare const check: Check<string>;
export declare const all: Check<string>[];
export declare const every: Check<string>[];
export type Maker<T> = new (value: T) => T;
export declare const makers: Map<string, Maker<string>>;
export {};
