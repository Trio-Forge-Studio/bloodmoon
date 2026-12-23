export declare class Point {
    readonly x: number;
    readonly y: number;
    static readonly zero: Point;
    constructor(x: number, y: number);
    with({ x, y }: {
        x?: number;
        y?: number;
    }): Point;
    length(): number;
}
