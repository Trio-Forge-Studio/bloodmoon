export declare class First {
    one: number;
}
export declare class Second {
    two: number;
}
export declare enum Kind {
    Low = 0,
    Mid = 1,
    High = 2
}
export declare const classes: First | Second;
export declare const texts: string;
export declare function pick(x: number): First | "text" | "other" | undefined;
export declare function kinds(x: number): Kind.Low | Kind.High;
export declare function every(x: number): Second | Kind;
export declare function made(x: number): First | ((y: number) => number);
export declare const held: Map<string, First | Second>;
export declare const list: (First | Second)[];
