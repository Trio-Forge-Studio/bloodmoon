// rules: @typescript-eslint/no-unsafe-unary-minus
enum E { a, b }
enum S { a = "a" }
export function f<T, U extends number, V extends string | number>(a: number, b: any, c: never, d: bigint, e: string, g: unknown, h: number | undefined, i: 1 | 2, j: number & { _b: 1 }, k: T, l: U, m: V, n: Vector3, o: boolean, p: {}, q: E, r: S, s: E.a, t: 1 | "c", u: number[]) {
	return [
		-a, -b, -c, -d, -e, -g, -h, -i, -j, -k, -l, -m, -n, -o, -p, -q, -r, -s, -t, -u,
		-(a), -(h as number), +e, !e, -1, -"a", -(e), -u[0], - /* c */ e,
	];
}
