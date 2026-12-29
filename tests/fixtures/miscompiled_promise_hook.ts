// What a promise does when it is cancelled throws, while another one ends the race, or ends `all` by failing: neither ever ends.
// JavaScript has no `onCancel`.
const got = { race: "nothing", all: "nothing" };
const slow = () =>
	new Promise<number>((_resolve, _reject, onCancel) => {
		onCancel?.(() => {
			throw "hook";
		});
	});
const bad = () => new Promise<number>((_resolve, reject) => task.defer(() => reject("bad")));
Promise.race([slow(), bad()]).then(
	() => (got.race = "a value"),
	e => (got.race = `${e}`),
);
Promise.all([slow(), bad()]).then(
	() => (got.all = "a value"),
	e => (got.all = `${e}`),
);

export async function told(what: keyof typeof got) {
	for (let i = 0; i < 20; i++) await Promise.resolve();
	return got[what];
}
