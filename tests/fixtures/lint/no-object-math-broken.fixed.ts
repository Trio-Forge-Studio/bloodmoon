// rules: roblox-ts/no-object-math
// fixes differ: the plugin's forget the parentheses of the operands, and find an operator in a comment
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
