// rules: roblox-ts/no-object-math
// fixes differ: the plugin's forget the parentheses of the operands, find an operator in a comment, and go by the names of types
declare const v3: Vector3;
declare const n: number;

export function broken() {
	return [
		v3.mul(2)),
		v3.mul(2 + n)),
		v3.add(v3 - v3)),
		v3 + v3.mul(2)),
		v3 as Vector3.add(v3),
		v3 /* a ).add(*/ + v3),
		(v3).sub(((v3))),
		(v3).add((v3)),
		(v3 ).add(( v3) ),
		(v3) /*.add(*/ + (v3)),
		v3.add(n > 1 ? v3 : v3)),
		((v3).add(v3)).add(((v3))),
		(v3.mul(2),
		v3 + v3.mul(-1),
		(v3) // why.add(v3),
		v3.add(print(1), v3)),
		new Vector3.add(v3),
	];
}

namespace Own {
	interface Vector3 {
		x: number;
	}
	class CFrame {
		x = 1;
	}
	type Vector2 = { x: number };
	enum Kind {
		UDim,
		Other,
	}
	declare const a: Vector3;
	declare const b: Vector2;
	declare const c: Kind;
	export const sums = [a.add(a), new CFrame().mul(new CFrame()), CFrame + 1, b + b, Kind.UDim + 1, Kind.Other + 1, c + 1, a instanceof CFrame, a.mul(-1), a.mul(2) + a];
}
export const own = Own.sums;
