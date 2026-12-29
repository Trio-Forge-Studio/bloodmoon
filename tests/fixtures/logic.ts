declare const maybeStr: string | undefined;
declare const maybeNum: number | undefined;
declare const flag: boolean;
declare const maybeFlag: boolean | undefined;
declare const obj: { a?: { b: number; c?: string } } | undefined;
const a = maybeStr || "d";
const b = maybeStr ?? "d";
const c = maybeFlag ?? true;
const d = flag && maybeStr;
const e = maybeNum && maybeStr && flag;
const f = flag || maybeFlag || a === "x";
if (maybeStr) print(1);
if (!maybeStr) print(2);
if (maybeNum !== undefined && maybeNum > 2) print(3);
if (maybeNum && flag) {
	print(4);
} else if (maybeStr || flag) {
	print(5);
} else {
	print(6);
}
let k = 0;
const g = flag && k++;
const h = flag ? k++ : 2;
const j = maybeStr ? "y" : "n";
let l: string | undefined = maybeStr;
l ??= "z";
let m: number | undefined = maybeNum;
m ||= 3;
m &&= 4;
if (obj && obj.a) print(obj.a.b);
while (k < 10 && flag) k++;
while (k++ < 20) print(k);
do {
	k--;
} while (k > 0 && !flag);
print(a, b, c, d, e, f, g, h, j, l, m, flag === true, !flag || !maybeFlag);
export {};
