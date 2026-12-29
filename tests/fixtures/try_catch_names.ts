// A caught variable counts as constant unless a `let` holds the whole `try`.
declare function use(...xs: unknown[]): void;
declare function may(...xs: unknown[]): void;
let i = 0;
try {
	may("a");
} catch (e) {
	use(e, i, i++);
}
export const inConst = () => {
	try {
		may("b");
	} catch (e) {
		use(e, i++);
	}
};
export let inLet = () => {
	try {
		may("c");
	} catch (e) {
		use(e, i++);
	}
};
export function shadow(e: number) {
	try {
		may(e);
	} catch (e) {
		const f = (e: string) => e;
		use(e, f("x"));
	}
	return e;
}
export function twice() {
	try {
		may(1);
	} catch (_e) {
		print(_e);
		try {
			may(2);
		} catch (e) {
			print(e, _e);
			throw _e;
		}
	}
}
export function names(_left: number, _value: number) {
	try {
		return _left;
	} catch {}
	return _value;
}
