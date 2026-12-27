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

export function more(x: number | undefined, u: unknown) {
	(x satisfies unknown) ??= 1;
	(x as unknown) ??= 2;
	x! ??= 3;
	(x satisfies unknown) -= 1;
	(x as number) -= 1;
	x! -= 1;
	(x satisfies unknown)++;
	(x as number)++;
	x!++;
	--(x! satisfies number);
	(u as number) += 1;
	(u as number)++;
	return [(x satisfies unknown)++, (x as number)--, x!++, ((x satisfies unknown) ??= 9), ((x satisfies unknown) &&= 0), x, u];
}
