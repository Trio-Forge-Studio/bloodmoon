type BuiltinIteratorReturn = intrinsic;
export declare const last: BuiltinIteratorReturn;
/** `this` has the type a function asks for all the same. */
interface Counter {
    count: number;
    step(this: Counter): number;
}
export declare const counter: Counter;
declare global {
    interface Function {
        shared: string;
    }
}
export type Shared = (typeof print)["shared"];
export {};
