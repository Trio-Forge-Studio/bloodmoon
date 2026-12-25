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
		v3.add(v3),
		v3.sub(v3),
		v3.mul(v3),
		v3.div(v3),
		v3.mul(2),
		v3.div(2),
		v3 + 2,
		v3 - n,
		v2.add(v2),
		v2.mul(2),
		v2.div(n),
		v2 + v3,
		v2 * v3,
		v2i.add(v2i),
		v2i * 2,
		v2i.div(v2i),
		v3i.sub(v3i),
		v3i.mul(v3i),
		cf.mul(cf),
		cf.mul(v3),
		cf.add(v3),
		cf.sub(v3),
		cf + cf,
		cf / 2,
		cf * 2,
		u.add(u),
		u.sub(u),
		u * 2,
		u2.add(u2),
		u2.sub(u2),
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
		v3.mul(anything),
		v3.mul(undefined),
	];
}

export function swapped() {
	return [v3.mul(2), v2.mul(n), 2 / v3, 2 + v3, 2 - v3, v3 * cf, 2 * cf, 2 * v3i, 2 * u, v3.mul(-1), v3.mul(text), (v3.mul(2))];
}

export function compared() {
	return [v3 === v3, v3 !== v3, v3 == v3, v3 != undefined, v3 < v3, v3 > 1, v3 <= v3, 1 >= v3, "X" in v3, v3 in part, v3 instanceof Vector3, u === undefined];
}

export function unary() {
	return [v3.mul(-1), v2.mul(-1), -cf, u.mul(-1), u2.mul(-1), v2i.mul(-1), v3i.mul(-1), v3.mul(-1), +v3, ~v3, !v3, part.Position.mul(-1), v3.mul(-1), vector().mul(-1), maybe!.mul(-1), maybe.mul(-1), -n, -1];
}

export function nested() {
	return [
		v3.add(v3).add(v3),
		v3.mul(2).add(v3),
		v3.mul(2).add(v3),
		v3.add(v3.mul(2)),
		v3.add(v3.mul(2)),
		(v3.add(v3)).mul(2),
		(v3.sub(v3)).div(2),
		cf.mul(v3).add(v3),
		cf.mul(cf).mul(cf),
		-1 * cf * cf,
		v3.mul(-1).add(v3),
		v3.add(v3.mul(-1)),
		(v3.add(v3)).Magnitude,
		v3.mul(2).add(v3),
		v3.add(1).add(v3),
		v3.mul(v3.Dot(v3)),
		v3.Cross(v3).add(v3),
		v3.div(2).div(2),
		v3 % 2 + v3,
		n + v3.mul(n),
		n * n + n,
	];
}

export function shapes() {
	return [
		list[0].add(v3),
		part.Position.add(part.Size),
		part.CFrame.mul(part.CFrame),
		part.Position.X + 1,
		vector().add(vector()),
		new Vector3(1, 2, 3).mul(2),
		maybe!.add(v3),
		maybe.add(v3),
		either.mul(2),
		several.mul(2),
		branded.add(v3),
		(v3 as Vector3).add(v3),
		v3.add(v3),
		v3.add(v3),
		(v3).add((v3)),
		((v3)).add(v3),
		(v3).add(v3),
		(n > 1 ? v3 : v3).add(v3),
		anything.Position + v3,
		missing + v3,
		`${v3.add(v3)}`,
	];
}

export function assigned(a: Vector3) {
	a += v3;
	a = a.add(v3);
	a *= 2;
	const b = v3 && v3;
	const c = v3 ?? v3;
	const d = (v3, v3);
	return [a, b, c, d];
}

export function generic<T extends Vector3, U extends Vector2 | undefined, V>(t: T, w: U, x: V, y: T | undefined) {
	return [t.add(t), t.mul(2), w.add(v2), x + v3, x + x, y.add(v3), t.mul(-1), t.add(v3)];
}

export function narrowed(value: Vector3 | string) {
	if (typeIs(value, "Vector3")) {
		return value.mul(2);
	}
	return value + "a";
}

export function dead() {
	return 0;
	print(v3.add(v3), v3.mul(-1), v3.mul(2));
}
