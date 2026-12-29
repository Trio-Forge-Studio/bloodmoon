export declare function isText(value: unknown): value is string;
export declare class Tester {
    has(value: unknown): value is string;
}
export declare const make: <T>(is: (value: unknown) => value is T) => (value: unknown) => value is T;
