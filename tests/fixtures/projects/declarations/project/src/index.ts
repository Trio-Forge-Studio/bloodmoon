/** The whole of the package. */

import Counter, { Limits, step } from "shared/counter";
import * as shapes from "~/shapes";
import type { Unused } from "shared/counter";
import Maid from "@rbxts/maid";
import { Circle, Name as Label } from '~/shapes';
import "shared/effects";

export { Counter, step };
export type { Limits };
export * from "~/shapes";
export * as forms from "~/shapes";
export { area as size } from '~/shapes';

/** Makes a counter that starts at `from`. */
export function start(from = 0) {
	return new Counter(from);
}

const hidden: Unused = 1;
export const round = shapes.circle(2);
export const cleaner = new Maid();
export const labels = new Map<string, Label>();
export const measure = (shape: Circle) => shapes.area(shape) + hidden;

export default shapes;
