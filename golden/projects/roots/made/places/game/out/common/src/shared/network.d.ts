export interface Told {
    a: number;
}
export interface Box<T> {
    value: T;
}
export declare function box(): Box<Told>;
