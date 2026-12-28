// A text that a callback of a promise throws arrives in an object of its own, with the text in `error`. In an `async`
// function it arrives as it was thrown.
export async function callback() {
	try {
		await Promise.resolve(1).then(() => {
			throw "x";
		});
	} catch (err) {
		return err === "x" ? "a text" : (err as Promise.Error).error === undefined ? "no error" : "an object";
	}
	return "nothing";
}

export async function inAsync() {
	const fails = async () => {
		throw "x";
	};
	try {
		await fails();
	} catch (err) {
		return err === "x" ? "a text" : "an object";
	}
	return "nothing";
}
