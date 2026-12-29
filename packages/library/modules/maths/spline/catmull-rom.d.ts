import type { Curve } from "./index";

/**
 * A smooth curve through all of `points`, at least two of them. With `closed`, it goes on from the last to the first, and
 * needs three. For tracks, patrols and cameras.
 */
export declare function catmullRom(points: ReadonlyArray<Vector3>, options?: { closed?: boolean }): Curve;
