// `import a = M` where the name means something else too.
import foo = m1;
export namespace m1 {}
class foo {}
print(new foo());
let a = 1;
namespace M {}
import a = M;
print(a);
namespace Z.M {
	export function bar() {
		return "";
	}
}
export namespace A.M {
	interface M {
		size: number;
	}
	import M = Z.M;
	export function bar() {}
	export const m: M = { size: 1 };
	print(M.bar());
}
namespace Values {
	export const v = 1;
}
import v = Values.v;
type v = string;
export const s: v = "a";
print(v, s);
