/** @jsx make */
// The factory of the elements can be the variable of a loop, too, and get another name.
type Made = (...given: unknown[]) => number;
declare namespace make {
	namespace JSX {
		type Element = number;
		interface IntrinsicElements {
			box: {};
		}
	}
}
const make: Made = () => 9;
export function elements() {
	for (let make: Made = () => 0, n = 0; n++ < 2; ) {
		print(<box />);
		make = () => n;
		print(<box>{n}</box>);
		if (n === 1) {
			const make = "text";
			print(make);
			continue;
		}
	}
	return <box />;
}
