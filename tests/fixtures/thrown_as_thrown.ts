// What a `catch` gets is what was thrown, also behind a `finally`, an `await` and a generator.
export function text() {
	try {
		throw "no";
	} catch (e) {
		print(e === "no", e);
	}
}

export function digits() {
	try {
		throw 12;
	} catch (e) {
		print(e === 12, e);
	}
}

export function twice() {
	try {
		try {
			throw "deep";
		} catch (e) {
			throw e;
		}
	} catch (e) {
		print(e);
	}
}

export function cleaned(fails: boolean) {
	try {
		try {
			if (fails) throw "cleaned";
			return "kept";
		} finally {
			print("finally");
		}
	} catch (e) {
		return e;
	}
}

export function again(value: string | number) {
	try {
		try {
			throw value;
		} catch (e) {
			throw e;
		} finally {
			print("finally", value);
		}
	} catch (e) {
		return e === value;
	}
}

async function fails() {
	throw "later";
}

export async function later() {
	try {
		await fails();
	} catch (e) {
		print(e);
	} finally {
		print("done");
	}
}

function* numbers() {
	yield 1;
	throw "generated";
}

export function generated() {
	try {
		for (const n of numbers()) print(n);
	} catch (e) {
		print(e);
	}
}
