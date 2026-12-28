// A caught variable counts as constant unless a `let` holds the whole `try`.
declare function use(...xs: unknown[]): void;
let i = 0;
try {
	print("a");
} catch (e) {
	use(e, i, i++);
}
export const inConst = () => {
	try {
		print("b");
	} catch (e) {
		use(e, i++);
	}
};
export let inLet = () => {
	try {
		print("c");
	} catch (e) {
		use(e, i++);
	}
};
export function shadow(e: number) {
	try {
		print(e);
	} catch (e) {
		const f = (e: string) => e;
		use(e, f("x"));
	}
	return e;
}
export function twice() {
	try {
		print(1);
	} catch (_e) {
		print(_e);
		try {
			print(2);
		} catch (e) {
			print(e, _e);
			error(_e);
		}
	}
}
export function names(_exitType: number, _returns: number) {
	try {
		return _exitType;
	} catch {}
	return _returns;
}
