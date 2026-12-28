// `return` of a function straight out of a `try`: the function that has the `try` answers nothing.
function arrow(n: number) {
	try {
		return () => n;
	} catch {
		return () => -1;
	}
}
print(arrow(1) !== undefined);
function written(n: number) {
	try {
		return function () {
			return n;
		};
	} finally {
		print("finally");
	}
}
print(written(1) !== undefined);
function caught(n: number) {
	try {
		error("thrown", 0);
	} catch {
		return () => n;
	}
}
print(caught(1) !== undefined);

// The same with something around the function is right.
const use = (f: () => number) => f();
function called(n: number) {
	try {
		return use(() => n);
	} catch {
		return -1;
	}
}
function held(n: number) {
	try {
		return { f: () => n };
	} catch {
		return { f: () => -1 };
	}
}
function named(n: number) {
	try {
		const f = () => n;
		return f;
	} catch {
		return () => -1;
	}
}
print(called(1), held(2).f(), named(3)());
export {};
