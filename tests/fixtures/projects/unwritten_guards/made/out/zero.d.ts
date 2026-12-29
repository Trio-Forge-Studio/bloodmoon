import { isText, Tester } from "./tests";
export declare function last(value: string | Array<number>): string | number;
export declare const passed: {
    isText: typeof isText;
    isLong: (value: string | Array<number>) => value is string;
    made: (value: unknown) => value is string;
    tester: Tester;
};
