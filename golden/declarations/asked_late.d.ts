interface Dyed<T = Second> {
    tone?: T;
}
interface First {
    one: number;
}
interface Second {
    two: number;
}
export type Paint = Dyed | First | Second;
export declare function either(x: number, a: First, b: Second): Second | First;
type Copy = Pick<Dyed, keyof Dyed>;
export declare function toneOf(copy: Copy): Second | undefined;
export declare function spread(): void;
type Row = [number, number];
export declare function rows(x: number, a: Row, b: None): Row | [];
export type None = [];
export type Fixed = readonly [];
export type Held<T> = [T] | [];
export declare const nothing: (a: None, b: Fixed, c: Held<None>) => {
    a: [];
    b: readonly [];
    c: Held<[]>;
};
export declare class Box {
    ay?: string | undefined;
    ef?: number | undefined;
    el?: keyof Box | undefined;
    em?: Box["ef"];
    constructor(ay?: string | undefined, ef?: number | undefined, el?: keyof Box | undefined, em?: Box["ef"]);
}
export declare function names(x: number, b: "em" | "ay" | "ef"): "ay" | "ef" | "em" | "el";
export declare const mapped: (h: string[] | { [P in "ay"]?: P; }) => {
    ay?: "ay" | undefined;
} | string[];
export {};
