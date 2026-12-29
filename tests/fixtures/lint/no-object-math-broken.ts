// rules: roblox-ts/no-object-math
// fixes differ: the plugin's forget the parentheses of the operands, and find an operator in a comment
declare const v3: Vector3;
declare const n: number;

export function broken() {
	return [
		2 * (v3),
		v3 * (2 + n),
		v3 + (v3 - v3),
		2 * (v3 + v3),
		v3 as Vector3 + v3,
		v3 /* a ) + */ + v3,
		(v3) - ((v3)),
		(v3)+(v3),
		(v3 ) + ( v3 ),
		(v3) /* + */ + (v3),
		v3 + (n > 1 ? v3 : v3),
		((v3) + v3) + ((v3)),
		(2) * v3,
		-(v3 + v3),
		(v3) // why
			+ v3,
		v3 + (print(1), v3),
		new Vector3 + v3,
	];
}
