import { Point } from "./point";
export type Name = "circle" | "square";
export interface Circle {
    kind: "circle";
    at: Point;
    radius: number;
}
export interface Square {
    kind: "square";
    at: Point;
    side: number;
}
export type Shape = Circle | Square;
export declare enum Color {
    Red = 0,
    Green = 4,
    Blue = 5
}
export declare function circle(radius: number, at?: Point): Circle;
export declare const area: (shape: Shape) => number;
export declare namespace Units {
    const METER = 1;
    const toInches: (meters: number) => number;
}
