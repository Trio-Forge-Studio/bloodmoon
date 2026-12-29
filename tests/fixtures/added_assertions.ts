// A function that is given an assertion, and a `this` that comes from what the function is given to.
type Text = string;

function check() {
	return 1;
}
check.text = (v: unknown): asserts v is Text => {
	if (v === 0) error("no text");
};
check.fail = (): never => {
	error("failed");
};

export function size(v: string | number) {
	check.text(v);
	return v.size() + check();
}

export function either(b: boolean) {
	let s: string;
	if (b) {
		s = "a";
	} else {
		check.fail();
	}
	return s;
}

export function inside(v: string | number) {
	function own() {}
	own.text = (x: unknown): asserts x is Text => {};
	own.text(v);
	return v.size();
}

interface Sure {
	sure(v: unknown): asserts v;
	stop(): never;
}

function give<T>(cb: (this: T) => number) {
	return cb !== undefined;
}

export function given(v: string | undefined) {
	return give<Sure>(function () {
		const later = () => {
			this.sure(v);
			return v.size();
		};
		if (v === undefined) this.stop();
		return v.size() + later();
	});
}
