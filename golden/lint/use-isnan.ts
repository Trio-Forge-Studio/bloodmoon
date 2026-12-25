// rules: use-isnan
declare const a: number;
declare const b: number[];
declare namespace Number { const NaN: number; }
print(a === NaN, a !== NaN, a == NaN, a != NaN);
print(NaN < a, NaN > a, a <= NaN, a >= NaN, NaN === NaN);
print(a + NaN, a && NaN, NaN, a << NaN, NaN in b);
print(a === (NaN), a === (1, NaN), a === (NaN, 1));
print(a === (NaN as number), a === NaN!);
print(a === Number.NaN, a === Number["NaN"], a === Number?.NaN);
switch (NaN) {
	case 1:
		break;
}
switch (a) {
	case 1:
	case NaN:
		break;
	case (1, NaN):
		print(a);
		break;
	default:
}
b.indexOf(NaN);
b.lastIndexOf(NaN);
export function c(NaN: number) {
	return a === NaN;
}
