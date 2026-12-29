// rules: use-isnan [{ "enforceForIndexOf": true, "enforceForSwitchCase": false }]
declare const a: number;
declare const b: number[] | undefined;
print(a === Number.NaN, a === Number["NaN"], a === Number?.NaN, a === Number.a);
print(a === (Number).NaN, a === (Number.NaN), a === game.NaN);
switch (NaN) {
	case NaN:
		break;
}
b.indexOf(NaN);
b.lastIndexOf(NaN, 1);
b?.indexOf(NaN);
b["indexOf"](Number.NaN);
(b?.indexOf)((1, NaN));
b.indexOf(NaN, 1, 2);
b.indexOf(1, NaN);
b.indexOf();
b.includes(NaN);
indexOf(NaN);
export {};
