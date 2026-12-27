// A `satisfies` around what is assigned to leaves its type as it is.

export function numbers(a: number, b?: number) {
	(a satisfies unknown) &&= 2;
	(a satisfies unknown) += 1;
	((a satisfies unknown) satisfies number) *= 3;
	(b satisfies unknown) ??= 4;
	(b! satisfies unknown) ||= 5;
	b! -= 1;
	return [a, b];
}

export function texts(held: { a?: string; b: string }) {
	(held.a satisfies unknown) ||= "a";
	(held.b satisfies unknown) &&= "b";
	(held.b satisfies unknown) += "c";
	held.a! ??= "d";
	return [held.a, held.b];
}
