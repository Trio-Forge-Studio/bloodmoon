/** The whole of the package. */
import Counter, { Limits, step } from "./shared/counter";
import * as shapes from "./shared/shapes/index";
import Maid from "@rbxts/maid";
import { Circle } from "./shared/shapes/index";
import "./shared/effects";
export { Counter, step };
export type { Limits };
export * from "./shared/shapes/index";
export * as forms from "./shared/shapes/index";
export { area as size } from "./shared/shapes/index";
/** Makes a counter that starts at `from`. */
export declare function start(from?: number): Counter;
export declare const round: shapes.Circle;
export declare const cleaner: Maid;
export declare const labels: Map<string, shapes.Name>;
export declare const measure: (shape: Circle) => number;
export default shapes;
