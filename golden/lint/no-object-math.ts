declare const v2: Vector2;
declare const v3: Vector3;
declare const v2i: Vector2int16;
declare const v3i: Vector3int16;
declare const cf: CFrame;
declare const u: UDim;
declare const u2: UDim2;
declare const n: number;
declare const text: string;
declare const anything: any;
declare const maybe: Vector3 | undefined;
declare const either: Vector3 | number;
declare const several: Vector2 | Vector3;
declare const branded: Vector3 & { readonly _brand: "a" };
declare const part: Part;
declare const list: Array<Vector3>;
declare function vector(): Vector3;

export function binary() {
	return [
		v3 + v3,
		v3 - v3,
		v3 * v3,
		v3 / v3,
		v3 * 2,
		v3 / 2,
		v3 + 2,
		v3 - n,
		v2 + v2,
		v2 * 2,
		v2 / n,
		v2 + v3,
		v2 * v3,
		v2i + v2i,
		v2i * 2,
		v2i / v2i,
		v3i - v3i,
		v3i * v3i,
		cf * cf,
		cf * v3,
		cf + v3,
		cf - v3,
		cf + cf,
		cf / 2,
		cf * 2,
		u + u,
		u - u,
		u * 2,
		u2 + u2,
		u2 - u2,
		u2 / 2,
		v3 % 2,
		v3 ** 2,
		v3 & 1,
		v3 | 1,
		v3 ^ 1,
		v3 << 1,
		v3 >> 1,
		v3 >>> 1,
		v3 + text,
		v3 * anything,
		v3 * undefined,
	];
}

export function swapped() {
	return [2 * v3, n * v2, 2 / v3, 2 + v3, 2 - v3, v3 * cf, 2 * cf, 2 * v3i, 2 * u, -1 * v3, text * v3, (2) * (v3)];
}

export function compared() {
	return [v3 === v3, v3 !== v3, v3 == v3, v3 != undefined, v3 < v3, v3 > 1, v3 <= v3, 1 >= v3, "X" in v3, v3 in part, v3 instanceof Vector3, u === undefined];
}

export function unary() {
	return [-v3, -v2, -cf, -u, -u2, -v2i, -v3i, -(v3), +v3, ~v3, !v3, -part.Position, - v3, -vector(), -maybe!, -maybe, -n, -1];
}

export function nested() {
	return [
		v3 + v3 + v3,
		v3 * 2 + v3,
		2 * v3 + v3,
		v3 + 2 * v3,
		v3 + v3 * 2,
		(v3 + v3) * 2,
		(v3 - v3) / 2,
		cf * v3 + v3,
		cf * cf * cf,
		-1 * cf * cf,
		-v3 + v3,
		v3 + -v3,
		(v3 + v3).Magnitude,
		v3.mul(2) + v3,
		v3.add(1) + v3,
		v3.Dot(v3) * v3,
		v3.Cross(v3) + v3,
		v3 / 2 / 2,
		v3 % 2 + v3,
		n + n * v3,
		n * n + n,
	];
}

export function shapes() {
	return [
		list[0] + v3,
		part.Position + part.Size,
		part.CFrame * part.CFrame,
		part.Position.X + 1,
		vector() + vector(),
		new Vector3(1, 2, 3) * 2,
		maybe! + v3,
		maybe + v3,
		either * 2,
		several * 2,
		branded + v3,
		(v3 as Vector3) + v3,
		v3+v3,
		v3 + // more
			v3,
		(v3) + (v3),
		((v3)) + v3,
		(v3)
			+ v3,
		(n > 1 ? v3 : v3) + v3,
		anything.Position + v3,
		missing + v3,
		`${v3 + v3}`,
	];
}

export function assigned(a: Vector3) {
	a += v3;
	a = a + v3;
	a *= 2;
	const b = v3 && v3;
	const c = v3 ?? v3;
	const d = (v3, v3);
	return [a, b, c, d];
}

export function generic<T extends Vector3, U extends Vector2 | undefined, V>(t: T, w: U, x: V, y: T | undefined) {
	return [t + t, t * 2, w + v2, x + v3, x + x, y + v3, -t, t + v3];
}

export function narrowed(value: Vector3 | string) {
	if (typeIs(value, "Vector3")) {
		return value * 2;
	}
	return value + "a";
}

export function dead() {
	return 0;
	print(v3 + v3, -v3, 2 * v3);
}
