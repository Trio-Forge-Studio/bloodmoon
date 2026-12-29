import type { Curve } from "./index";

/**
 * Straight lines from point to point, whose corners are arcs of a circle. For roads and the ways of a tower defence.
 * Where two corners are close, their arcs are smaller than `radius`. A turn straight back stays sharp.
 *
 * With `closed`, a line leads from the last point to the first, and the curve starts behind the corner of the first.
 */
export declare function rounded(points: ReadonlyArray<Vector3>, options: { radius: number; closed?: boolean }): Curve;
