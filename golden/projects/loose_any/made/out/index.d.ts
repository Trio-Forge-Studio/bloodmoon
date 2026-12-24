export declare function told(first: any, second?: any, ...rest: any[]): void;
export declare class Held {
    field: any;
    static whole: any;
    known: number;
    constructor();
    method(arg: any): void;
}
export type Mapped = {
    [K in "a" | "b"]: ;
};
declare function gives(x: any): any;
export type Given = ReturnType<typeof gives>;
export {};
