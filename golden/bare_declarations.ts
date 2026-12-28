// Enums and functions as the whole body of a branch or a loop. TypeScript 7.1 refuses a class there.
export function run(on: boolean) {
	const out = new Array<string>();
	if (on)
		enum C {
			A = 1,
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
		enum D {
			B,
		}
	do enum F {}
	while (out.size() > 0);
	if (!on)
		if (on) enum G {}
	out.push("done");
	return out.join(",");
}
export {};
