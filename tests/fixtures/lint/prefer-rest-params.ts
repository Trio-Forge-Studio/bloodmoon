// rules: prefer-rest-params
export function a() {
	print(arguments);
	print(arguments[0], arguments.length, arguments["length"], (arguments).length);
	const b = () => arguments;
	type C = typeof arguments;
	type D = (typeof arguments)["length"];
	type E = typeof arguments.length;
	function f() {
		return arguments;
	}
	return b as unknown as [C, D, E, typeof f];
}
export const g = function (h = arguments) {
	return h;
};
export const i = () => arguments;
print(arguments);
export class J {
	k = arguments;
	constructor() {
		print(arguments);
	}
	l() {
		return arguments;
	}
	get m() {
		return arguments;
	}
	static {
		print(arguments);
	}
}
export function n(arguments: number) {
	return arguments;
}
export function o() {
	const arguments = 1;
	return arguments;
}
export function p() {
	const q = (arguments: number) => arguments;
	{
		let arguments = q(1);
		arguments++;
	}
	arguments = 1;
	arguments.r = 1;
	return arguments;
}
export const s = {
	t() {
		return { arguments };
	},
	u: arguments,
};
export function x() {
	return function (y = arguments, z = () => arguments) {
		return [y, z];
	};
}
declare function v(w: typeof arguments): void;
