// `return` of a function straight out of a `try`, for which roblox-ts has the function around it answer nothing.
function arrow(n: number) {
	try {
		if (n < 0) error("thrown", 0);
		return () => n;
	} catch {
		return () => -1;
	}
}
print(arrow(1)(), arrow(-2)());
function written(n: number) {
	try {
		return function () {
			return n;
		};
	} finally {
		print("finally");
	}
}
print(written(2)());
function caught(n: number) {
	try {
		error("thrown", 0);
	} catch {
		return () => n;
	}
}
print(caught(3)());

// The same with something around the function, which roblox-ts has right.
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
		if (n < 0) error("thrown", 0);
		return { f: () => n };
	} catch {
		return { f: () => -1 };
	}
}
function named(n: number) {
	try {
		if (n < 0) error("thrown", 0);
		const f = () => n;
		return f;
	} catch {
		return () => -1;
	}
}
print(called(1), held(2).f(), held(-2).f(), named(3)(), named(-2)());
export {};
