/**
 * A curve through or near some points. Each kind has its own path to import from: `catmullRom` from
 * `bloodmoon/maths/spline/catmull-rom`, `bezier` from `bloodmoon/maths/spline/bezier` and `rounded` from `bloodmoon/maths/spline/rounded`.
 *
 * Everything is said in studs along the curve, so what moves evenly in studs moves at a steady speed, in the bends too.
 * Before its start and past its end, an open curve gives that end. A closed one goes round.
 */
export interface Curve {
	/** @hidden Only the makers make one. */
	readonly _nominal_Curve: unique symbol;

	/** How long the curve is, in studs. */
	readonly length: number;

	/** The place `studs` along the curve. */
	positionAt(studs: number): Vector3;

	/** The way the curve goes there, one stud long. */
	directionAt(studs: number): Vector3;

	/**
	 * The place, looking ahead along the curve and level, as `CFrame.lookAt` does.
	 * @param roll How far to lean to the left, in radians.
	 */
	cframeAt(studs: number, roll?: number): CFrame;

	/**
	 * The place, looking ahead, and turning with the curve only as far as it has to. For loops and steep stretches, where
	 * {@link cframeAt} would turn over at once. It starts level.
	 * @param roll How far to lean to the left, in radians.
	 */
	carriedCFrameAt(studs: number, roll?: number): CFrame;

	/** The place of the curve nearest to `point`, in studs along it. */
	nearest(point: Vector3): number;

	/**
	 * The same, but only within 20 studs along the curve from `studs`, the last known place. So what follows a curve that
	 * crosses itself stays on its own part.
	 */
	nearestAround(point: Vector3, studs: number): number;

	/** How far to lean into the bends, for the `roll` of {@link cframeAt}. */
	bank(options: BankOptions): Bank;

	/** Puts the curve through other points, as many as there are. Cheaper than a new curve, for a rope that moves each frame. */
	move(points: ReadonlyArray<Vector3>): void;
}

export interface BankOptions {
	/** How fast it goes, in studs a second. Faster leans further. */
	speed: number;
	/** The furthest it leans, in radians. */
	most: number;
	/** Over how many studs to spread each change. More is softer. */
	over: number;
	/** `Workspace.Gravity` of the game. 196.2 when left out, as in a new place. */
	gravity?: number;
}

/** How far to lean at each place of a curve, as it was when this was made. */
export interface Bank {
	/** @hidden Only `bank` makes one. */
	readonly _nominal_Bank: unique symbol;

	/** The lean `studs` along the curve, in radians, to the left when above 0. */
	at(studs: number): number;
}
