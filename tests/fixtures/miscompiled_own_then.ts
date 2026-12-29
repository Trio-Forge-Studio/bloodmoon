// An object with a `then` of its own: JavaScript waits for what it gives.
const job = {
	then(resolve: (n: number) => void) {
		resolve(25);
	},
};

export async function awaited() {
	return typeIs(await job, "number");
}

export async function together() {
	const [first] = await Promise.all([job]);
	return typeIs(first, "number");
}

export async function returned() {
	const early = async () => job;
	return typeIs(await early(), "number");
}
