// `bigint` as a type: roblox-ts has no literals of it, but takes the values something else gives.
declare const a: bigint;
declare const c: bigint;
declare const n: number;
declare const s: string;
declare const u: string | bigint;
declare const nb: number | bigint;
declare const anyV: never;
declare const unk: unknown;
declare const opt: bigint | undefined;
declare const b: boolean;
declare function take(x: bigint): void;
declare function gen<T extends bigint>(x: T): T;
declare function id<T>(x: T): T;
declare namespace N {
	const x: bigint;
	function f(x: bigint): 1n;
}
take(N.x);
take(N.f(a));

function case0() {
	const x: bigint = undefined!;
}

function case1() {
	let x: bigint = a; x = c;
}

function case2() {
	const x: bigint = anyV;
}

function case3() {
	const x: bigint | undefined = undefined;
}

function case4() {
	const x: unknown = a;
}

function case5() {
	const x: {} = a;
}

function case6() {
	const x: defined = a;
}

function case7() {
	const x: {} | undefined = opt;
}

function case8() {
	const x: any = a;
}

function case9() {
	const x: Object = a;
}

function case10() {
	take(a);
}

function case11() {
	const x = gen(a);
	take(x);
}

function case12() {
	const x = id(a);
	take(x);
}

function case13() {
	type A = 1n;
	const x: A = undefined!;
	take(x);
}

function case14() {
	type A = -1n;
	const x: A = undefined!;
	take(x);
}

function case15() {
	type A = 1n | 2n;
	const x: A = undefined!;
	take(x);
	const y: 1n = x;
}

function case16() {
	type A = 0x10n;
	const x: 16n = undefined! as A;
}

function case17() {
	type A = 1_0n;
	const x: 10n = undefined! as A;
}

function case18() {
	const x = ~a;
}

function case19() {
	const x = !a;
}

function case20() {
	print(!a);
}

function case21() {
	if (a) print(1);
}

function case22() {
	while (a) print(1);
}

function case23() {
	const x = a ? 1 : 2;
}

function case24() {
	const x = a && 1;
}

function case25() {
	const x = a || 1;
}

function case26() {
	const x = opt ?? a;
	take(x);
}

function case27() {
	const x = opt && 1;
}

function case28() {
	if (opt) take(opt);
}

function case29() {
	if (opt !== undefined) take(opt);
}

function case30() {
	a + c;
}

function case31() {
	const x = a + c;
	take(x);
}

function case32() {
	const x = a - c;
	take(x);
}

function case33() {
	const x = a * c;
	take(x);
}

function case34() {
	const x = a / c;
	take(x);
}

function case35() {
	const x = a % c;
	take(x);
}

function case36() {
	const x = a ** c;
	take(x);
}

function case37() {
	const x = a | c;
	take(x);
}

function case38() {
	const x = a & c;
	take(x);
}

function case39() {
	const x = a ^ c;
	take(x);
}

function case40() {
	const x = a << c;
	take(x);
}

function case41() {
	const x = a >> c;
	take(x);
}

function case42() {
	const x = a + s;
	x.size();
}

function case43() {
	const x = s + a;
	x.size();
}

function case44() {
	const x = `${a}`;
	x.size();
}

function case45() {
	const x: `${bigint}` = "1";
}

function case46() {
	const x: `${bigint}` = "-1";
}

function case47() {
	const x: `a${bigint}` = "a10";
}

function case48() {
	const x: `${1n}` = "1";
}

function case49() {
	const x: `${1n | 2n}` = "2";
}

function case50() {
	type A<T> = T extends `${infer N extends bigint}` ? N : never;
	const x: A<"12"> = undefined!;
	take(x);
}

function case51() {
	type A<T> = T extends `${infer N extends bigint}` ? N : never;
	const x: 13n = undefined! as A<"1.5">;
}

function case52() {
	let x = a; x++;
}

function case53() {
	let x = a; ++x;
}

function case54() {
	let x = a; x--;
}

function case55() {
	let x = a; x += c;
}

function case56() {
	let x = a; x -= c;
}

function case57() {
	let x = a; x *= c;
}

function case58() {
	let x = a; x |= c;
}

function case59() {
	let x = a; x **= c;
}

function case60() {
	let x = a; x ??= c;
}

function case61() {
	let x = opt; x ??= c;
	take(x);
}

function case62() {
	let x = opt; x ||= c;
	take(x);
}

function case63() {
	let x = s; x += a;
	x.size();
}

function case64() {
	print(n >= a);
}

function case65() {
	print(a === c);
}

function case66() {
	print(a === undefined);
}

function case67() {
	print(nb === a);
}

function case68() {
	if (typeIs(u, "string")) u.size(); else take(u);
}

function case69() {
	if (typeIs(nb, "number")) print(nb + 1); else take(nb);
}

function case70() {
	print(typeOf(a));
}

function case71() {
	switch (a) { case c: print(1); break; default: print(2); }
}

function case72() {
	const {} = a;
}

function case73() {
	type X = bigint extends number ? 1 : 2;
	const x: X = 2;
}

function case74() {
	type X = 1n extends bigint ? 1 : 2;
	const x: X = 1;
}

function case75() {
	type X = bigint extends 1n ? 1 : 2;
	const x: X = 2;
}

function case76() {
	type X = bigint extends {} ? 1 : 2;
	const x: X = 1;
}

function case77() {
	type X = bigint extends object ? 1 : 2;
	const x: X = 2;
}

function case78() {
	type X = bigint extends defined ? 1 : 2;
	const x: X = 1;
}

function case79() {
	type X = Extract<string | bigint | 1n, bigint>;
	const x: X = a;
}

function case80() {
	type X = NonNullable<bigint | undefined>;
	const x: X = a;
}

function case81() {
	type X = bigint & { _brand: 1 };
	const x: X = undefined!;
	take(x);
	x._brand;
}

function case82() {
	type X = 1n & bigint;
	const x: X = undefined!;
	const y: 1n = x;
}

function case83() {
	const x: { a: bigint } = { a };
	take(x.a);
}

function case84() {
	const x: bigint[] = [a, c];
	take(x[0]);
}

function case85() {
	const m = new Map<bigint, string>();
	m.set(a, "x");
	m.get(c);
}

function case86() {
	const m = new Set([a]);
	m.has(c);
}

function case87() {
	function f(x: bigint) { return x; } take(f(a));
}

function case88() {
	function f(x: bigint = a) { return x; } f();
}

function case89() {
	const f = (x: bigint): bigint => x;
	f(a);
}

function case90() {
	class C { x: bigint = a; m() { return this.x; } } take(new C().m());
}

function case91() {
	type A<T extends bigint> = T;
	const x: A<1n> = undefined!;
	take(x);
}

function case92() {
	const x = a as unknown as number;
}

function case93() {
	const x = nb as bigint;
	take(x);
}

function case94() {
	const x = unk as bigint;
	take(x);
}

function case95() {
	const x = a as 1n;
}

function case96() {
	const x = a satisfies bigint;
}

function case97() {
	const x = <bigint>a;
}

function case98() {
	print(a);
}

function case99() {
	tostring(a).size();
}

function case100() {
	tonumber(a);
}

function case101() {
	const x: typeof a = c;
	take(x);
}

function case102() {
	let x: bigint; x = a;
	take(x);
}

function case103() {
	let x = b ? a : s;
	if (typeIs(x, "string")) x.size(); else take(x);
}

function case104() {
	function f<T extends bigint>(x: T) { return x + x; } take(f(a));
}

function case105() {
	function f<T extends bigint>(x: T): bigint { return x; }
}

function case106() {
	void a;
}

function case107() {
	throw a;
}

function case108() {
	type A = 1n;
	const f = (x: A | 2n) => { if (x === (undefined! as A)) { const y: 1n = x; } };
}

function case109() {
	const f = (...args: bigint[]) => args[0];
	take(f(a, a));
}

function case110() {
	const x: ReadonlyArray<bigint> = [a];
	x.forEach(v => take(v));
}

function case111() {
	const x: Partial<{ a: bigint }> = {};
	if (x.a) take(x.a);
}

function case112() {
	const x: Partial<{ a: bigint }> = {};
	take(x.a!);
}

function case113() {
	const x: Readonly<bigint> = a;
	take(x);
}

function case114() {
	type A = { [K in "a"]: bigint };
	const x: A = { a };
	take(x.a);
}

function case115() {
	type U = Uppercase<`${bigint}`>;
	const x: U = "1";
}

function case116() {
	opt!;
	take(opt!);
}

function case117() {
	new Map([[a, 1]]).get(c);
}

function case118() {
	const x: `${bigint}` = `${a}`;
}

function case119() {
	const x: `${bigint}` = "0x10";
}

function case120() {
	const x: `${bigint}` = "-0";
}

function case121() {
	const x: `${bigint | string}` = "q";
}

function case122() {
	const x: `${bigint | boolean}` = "true";
}

function case123() {
	type A<T> = T extends `a${infer N extends 1n | 2n}` ? N : never;
	const x: string = undefined! as A<"a3">;
}

function case124() {
	const x = { a };
	x.a++;
}

function case125() {
	let x = nb; x++;
}

function case126() {
	u + "a";
}

function case127() {
	function f<T extends bigint>(x: T) { x - 1; }
}

function case128() {
	function f<T extends bigint>(x: T) { let y = x; y++; }
}

function case129() {
	const x: { a?: number } = a;
}

function case130() {
	const x: number = undefined! as keyof bigint;
}

function case131() {
	const x: `${bigint}` = `${undefined! as bigint}`;
}

function case132() {
	const x: `a${number | bigint}` = `a${undefined! as bigint}`;
}

function case134() {
	enum E { A = -1, B = -A, C = -(1) } const x: E.A = -1;
}

function case135() {
	const enum E { A = 1 } const x: number = -E.A;
}
