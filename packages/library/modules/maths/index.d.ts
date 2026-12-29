/**
 * The multiple of `step` nearest to `value`: `roundTo(12.34, 0.1)` is 12.3, and `roundTo(17, 5)` is 15.
 * A half goes away from zero, as with `math.round`. A step of 0 changes nothing.
 */
export declare function roundTo(value: number, step: number): number;

/**
 * Goes from `from` towards `to`, by at most `most`, and never past it. For a steady speed, `most` is `speed * dt`.
 */
export declare function moveTowards(from: number, to: number, most: number): number;
export declare function moveTowards(from: Vector3, to: Vector3, most: number): Vector3;
export declare function moveTowards(from: Vector2, to: Vector2, most: number): Vector2;

/**
 * Follows `to` smoothly: fast while it is far, slowly when near. Call it each frame with what it gave the last time.
 * While `to` stands still, the frame rate makes no difference at all, and hardly any while it moves.
 * @param halfLife In how many seconds it covers half of the way that is left. 0.1 is brisk, 0.5 is lazy, and 0 is there at once.
 * @param dt The seconds since the last call.
 */
export declare function damp(from: number, to: number, halfLife: number, dt: number): number;
export declare function damp(from: Vector3, to: Vector3, halfLife: number, dt: number): Vector3;
export declare function damp(from: Vector2, to: Vector2, halfLife: number, dt: number): Vector2;
export declare function damp(from: CFrame, to: CFrame, halfLife: number, dt: number): CFrame;
