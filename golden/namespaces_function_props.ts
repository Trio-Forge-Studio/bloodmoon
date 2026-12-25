// A property that a file gives a function of a namespace: roblox-ts takes the assignment for the
// declaration of the namespace, and declares its name there.
declare namespace app { function foo(): void; function late(): void; }
namespace real { export function foo() {} export namespace In { export function g() {} } export const h = () => {}; }
namespace used { export function foo() {} }
namespace plain { export function foo() {} }
real.foo();
real.foo.bar = 1;
real.foo.bar = 2;
real.foo();
app.foo.bar = (function () {
	return 1;
})();
app.foo();
const early = () => used.foo();
early();
used.foo.count = 1;
if (plain.foo) {
	plain.foo.inner = 1;
}
plain.foo();
real.In.g.deep = 1;
real.In.g();
export { early };
namespace deep {
	export const before = () => In.g();
	export namespace In { export function g() {} }
	In.g();
}
deep.In.g.z = 1;
deep.In.g();
namespace called { export function foo() {} }
declare const key: string;
(called.foo as unknown as { [k: string]: number })[key] = 1;
called.foo();
namespace chained { export function foo() {} }
let other = 1;
other = chained.foo.first = 2;
print(other);
namespace wrapped { export function foo() {} }
(wrapped.foo.first = 2);
namespace blocks { export function foo() {} }
{
	blocks.foo.first = 2;
	blocks.foo();
}
