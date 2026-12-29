// What the promises of the runtime library do otherwise than those of JavaScript, beside running at once.
const got = {
	grown: "nothing",
	none: "nothing",
};

// A list that gets longer behind `allSettled`, which has read it by then.
const list = [new Promise<number>(resolve => task.defer(() => resolve(1)))];
Promise.allSettled(list).then(() => (got.grown = "ended"));
list.push(Promise.resolve(2));

// `any` of nothing.
Promise.any([]).then(
	() => (got.none = "a value"),
	() => (got.none = "rejected"),
);

export async function told(what: keyof typeof got) {
	for (let i = 0; i < 20; i++) await Promise.resolve();
	return got[what];
}
