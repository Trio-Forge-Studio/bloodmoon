export interface Wheel<T = number> { size: T; turn(by: number): Wheel<T>; }
export type Side = "left" | "right";
export declare class Axle { private left; private right?; private static count; private readonly spin; private turn; protected length: number; constructor(length: number); wheels(): Wheel[]; }
export declare namespace Parts { interface Bolt { width: number } namespace Deep { type Nut = Bolt | undefined; const count: number; } }
export declare const spare: Wheel<string>;
export declare enum Kind { Small, Large }
export default Axle;
