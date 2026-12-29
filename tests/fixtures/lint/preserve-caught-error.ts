// rules: preserve-caught-error
declare const game2: any;
function a() {
	try {
		print(1);
		throw new Error("fine");
	} catch (e) {
		if (e) throw new Error("missing");
		if (e) throw Error("missing");
		if (e) throw new Error();
		if (e) throw new Error;
		if (e) throw (new Error("missing"));
		if (e) throw new RangeError("missing", {});
		if (e) throw new TypeError("missing", { other: e });
		if (e) throw new Error("right", { cause: e });
		if (e) throw new Error("right", { cause: 1, cause: e });
		if (e) throw new Error("wrong", { cause: 1 });
		if (e) throw new Error("wrong", { cause: e, cause: game2 });
		if (e) throw new Error("wrong", { cause: (e as object) });
		if (e) throw new Error("wrong", { cause: e.message });
		if (e) throw new Error("wrong", { "cause": game2 });
		if (e) throw new Error("wrong", { ["cause"]: game2 });
		if (e) throw new Error("wrong", { cause() {} });
		if (e) throw new Error("wrong", { get cause() { return 1; } });
		if (e) throw new Error("unknown", { ...game2 });
		if (e) throw new Error("unknown", game2);
		if (e) throw new Error(...game2);
		if (e) throw new Error("unknown", ...game2);
		if (e) throw new Error("missing", { [game2]: e });
		if (e) throw new AggregateError([], "missing");
		if (e) throw new AggregateError([], { cause: e });
		if (e) throw new AggregateError([], "right", { cause: e });
		if (e) throw new AggregateError([], "wrong", { cause: 1 });
		if (e) throw new Other("other");
		if (e) throw new game2.Error("other");
		if (e) throw Error?.("optional");
		if (e) throw (Error)("missing");
		if (e) throw e;
		if (e) throw "text";
		print(() => {
			throw new Error("later");
		});
		for (const e of [1]) {
			throw new Error("shadowed", { cause: e });
		}
		{
			const e = 1;
			if (e) throw new Error("shadowed", { cause: e });
			throw new Error("missing");
		}
	}
}
function b() {
	try {
		print(1);
	} catch {
		throw new Error("no name");
	}
	try {
		print(1);
	} catch ({ message }) {
		throw new Error("in part", { cause: message });
	}
	try {
		print(1);
	} catch (cause) {
		if (cause) throw new Error("right", { cause });
		try {
			print(2);
		} catch (inner) {
			if (inner) throw new Error("outer", { cause });
			throw new Error("right", { cause: inner });
		} finally {
			print(3);
			throw new Error("missing");
		}
	}
	try {
		print(1);
	} catch (e) {
		class Error {
			constructor(message: string) {}
		}
		throw new Error("own");
	}
	try {
		print(1);
	} catch (e) {
		class C {
			static {
				throw new Error("block");
			}
			d() {
				throw new Error("method");
			}
			e = new Error("field");
		}
	}
}
print(a, b);
export {};
