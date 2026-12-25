// Names written with escapes, and what the parser takes that few write.
export {};
const \u0061bc = 1;
const o = { \u{62}: 2, "\u0063": 3 };
print(abc, \u{61}bc, o.b, o.\u0062, o.c);
function gre\u0065t(n\u0061me: string) {
	return `hi ${name}`;
}
print(greet("a"));
class C\u0031 {
	fi\u0065ld = 4;
	m\u{65}thod() {
		return this.field + this.fi\u{65}ld;
	}
}
print(new C1().method());
for (using a of [1, 2, 3]) print(a);
const using = 5;
print(using);
let namespace = 1;
namespace
namespace = 2;
print(namespace);
const [first = "a" in o ? 1 : 2] = [];
print(first);
for (let i = [1].size(); i < 3; i++) print(i);
type Named = `a"${string}` | `b\n${number}`;
const named: Named = 'a"c';
print(named);
