export function lerp(a: number, b: number, t: number) {
	return a + (b - a) * t;
}

export function inverseLerp(a: number, b: number, value: number) {
	return a === b ? 0 : (value - a) / (b - a);
}

export function remap(value: number, fromMin: number, fromMax: number, toMin: number, toMax: number) {
	return lerp(toMin, toMax, inverseLerp(fromMin, fromMax, value));
}

export function roundTo(value: number, step: number) {
	return math.round(value / step) * step;
}

/** Moves `current` toward `target` by at most `maxDelta`. */
export function approach(current: number, target: number, maxDelta: number) {
	if (math.abs(target - current) <= maxDelta) return target;
	return current + math.sign(target - current) * maxDelta;
}

export function damp(current: number, target: number, smoothing: number, dt: number) {
	return lerp(current, target, 1 - math.exp(-smoothing * dt));
}

export function flatDistance(a: Vector3, b: Vector3) {
	const dx = a.X - b.X;
	const dz = a.Z - b.Z;
	return math.sqrt(dx * dx + dz * dz);
}

export function withinCone(origin: Vector3, forward: Vector3, point: Vector3, angle: number): boolean {
	const offset = point.sub(origin);
	if (offset.Magnitude < 1e-3) return true;
	return forward.Unit.Dot(offset.Unit) >= math.cos(math.rad(angle / 2));
}

export function percent(part: number, whole: number) {
	return whole <= 0 ? 0 : math.clamp(part / whole, 0, 1);
}
