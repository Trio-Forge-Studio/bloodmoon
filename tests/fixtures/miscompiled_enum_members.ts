// A member of an enum under its bare name, in what is worked out when the program runs.
const same = (n?: number) => n ?? -1;
enum Bare {
	A = 2,
	B = same(A),
}
print(Bare.B);
enum Full {
	A = 2,
	B = same(Full.A),
	C = A + 1,
}
print(Full.B, Full.C);
export {};
