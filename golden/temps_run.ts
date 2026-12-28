// `temps` with loops that end.
const _exp = 1;
const _result = 2;
const result = [1, 2].map(v => v + _exp);
function outer(value: number) {
	const _value = value;
	const list = [value, _value].filter(v => v > 0);
	const list2 = list.filter(v => v > 1);
	{
		const list3 = list2.map(v => list2.map(w => v * w + _result));
		print(list3.size());
	}
	return list2.map(v => [v, v]).map(([a, b]) => a + b);
}
declare const s: string;
if (s) print(s);
if (s.sub(1)) print(1);
if (outer(1).size()) print(2);
else if (outer(2)[0]) print(3);
let rounds = 0;
while (outer(3)[rounds]) print(4, rounds++);
do {
	print(5);
} while (outer(4)[++rounds]);
const t1 = outer(1)[0] || 2;
const t2 = s || outer(1)[0] || "z";
const t3 = (s && outer(2)[0]) || (s && 1);
const t4 = !s.sub(2) && !outer(1)[0];
let c = 0;
const t5 = c++ || c++ || c++;
const t6 = c++ && c++;
const t7 = [c++, c++, c].map(v => v + c++);
const t8 = { a: c, b: c++, c: { d: c++ } };
const t9 = c > 2 ? (c > 3 ? c++ : 1) : c--;
print(outer(c++).map(v => v), outer(c).push(c++), result, t1, t2, t3, t4, t5, t6, t7, t8, t9);
export {};
