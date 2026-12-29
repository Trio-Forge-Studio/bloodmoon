// What a pattern takes out of a parameter can be assigned to, as the parameter itself can, and so can what `catch` is given.
export function label([x]: number[]) {
	switch (x) {
		case ++x:
			return "found";
		case 1:
			return "as it was";
	}
	return "none";
}
export const field = ({ x }: { x: number }) => {
	switch (x) {
		case ++x:
			return x;
		case --x:
			return 10 * x;
	}
	return 0;
};
export function deep({ a: [x, { b: y }] }: { a: [number, { b: number }] }) {
	const change = () => (y = 9);
	switch (y) {
		case change():
			return "changed";
		case x:
			return "kept";
	}
	return "none";
}
export function caught() {
	try {
		throw 1;
	} catch (e) {
		const change = () => {
			e = 2;
			return 2;
		};
		switch (e) {
			case change():
				return "changed";
			default:
				return "kept";
		}
	}
}
export function first([x]: number[]) {
	switch (x) {
		default:
			return "none";
		case ++x:
			return "found";
		case 1:
			return "as it was";
	}
}
// Nothing is assigned to this one.
export function still([x]: number[], other: () => number) {
	switch (x) {
		case other():
			return true;
	}
	return false;
}
