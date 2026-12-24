// Classes, enums and functions as the whole body of a branch or a loop.
export function run(on: boolean) {
	const out = new Array<string>();
	if (on)
		class C {
			a = 1;
		}
	else
		enum E {
			A,
		}
	if (on)
		function f() {
			return 1;
		}
	for (const i of [1, 2])
		class D {
			b = i;
		}
	do class F {}
	while (out.size() > 0);
	if (!on)
		if (on) class G {}
	out.push("done");
	return out.join(",");
}
