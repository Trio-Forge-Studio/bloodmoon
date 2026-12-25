type Handler<T> = (value: T) => void;
interface Box<T> {
    member: (value: T) => void;
}
export declare const wide: Handler<string | number>;
export declare const wider: Box<string>;
export declare const found: string | undefined;
/** `infer` goes the strict way all the same. */
type Taken<F> = F extends {
    a: (value: infer V) => void;
    b: (value: infer V) => void;
} ? V : never;
export type Both = Taken<{
    a: (value: string | number) => void;
    b: (value: number | boolean) => void;
}>;
export declare const both: Both;
export {};
