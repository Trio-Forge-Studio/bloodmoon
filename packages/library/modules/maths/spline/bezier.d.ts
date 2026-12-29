import type { Curve } from "./index";

/**
 * A curve of Bézier pieces, for paths drawn by hand. `points` has the start, then for each piece two handles, which pull
 * the curve without being on it, and its end: 4 points for one piece, 7 for two. With `closed`, the last end is left out, as
 * it is the start: 6 points for two pieces.
 */
export declare function bezier(points: ReadonlyArray<Vector3>, options?: { closed?: boolean }): Curve;
