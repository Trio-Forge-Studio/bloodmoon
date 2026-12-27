import { Modding } from "@flamework/core";
/** @metadata macro */
export declare function guard<T>(meta?: Modding.Generic<T, "guard">): (value: unknown) => value is T;
type Many<T> = T & {
    _flamework_macro_many: T;
};
/** @metadata macro */
export declare function kinds<T extends {
    kind: string;
}>(meta?: Many<(T extends T ? {
    [K in keyof T]: K;
}[keyof T] | T["kind"] : never)[]>): Many<(T extends T ? T["kind"] | { [K in keyof T]: K; }[keyof T] : never)[]> | undefined;
export {};
