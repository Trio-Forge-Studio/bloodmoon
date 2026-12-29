// The promises that `all` no longer needs because one failed, and those that lose in `race` or `any`: they go on in JavaScript, and
// are cancelled here where nothing else waits for them yet.
/** A promise that is open until `finish` is called. */
function open() {
	let finish!: () => void;
	const promise = new Promise<number>(resolve => (finish = () => resolve(42)));
	return { promise, finish };
}
async function valueOf(promise: Promise<number>) {
	try {
		return `${await promise}`;
	} catch {
		return "lost";
	}
}
export async function all() {
	const { promise, finish } = open();
	try {
		await Promise.all([promise, Promise.reject("bad")]);
	} catch {}
	finish();
	return valueOf(promise);
}
export async function race() {
	const { promise, finish } = open();
	await Promise.race([promise, Promise.resolve(1)]);
	finish();
	return valueOf(promise);
}
export async function any() {
	const { promise, finish } = open();
	await Promise.any([promise, Promise.resolve(1)]);
	finish();
	return valueOf(promise);
}
export async function thenInside() {
	const { promise, finish } = open();
	try {
		await Promise.all([promise.then(n => n), Promise.reject("bad")]);
	} catch {}
	finish();
	return valueOf(promise);
}
// What keeps one: a `then` before, or `allSettled`.
export async function keptForAll() {
	const { promise, finish } = open();
	const kept = promise.then(n => n);
	try {
		await Promise.all([promise, Promise.reject("bad")]);
	} catch {}
	finish();
	return `${await valueOf(kept)} ${await valueOf(promise)}`;
}
export async function keptForRace() {
	const { promise, finish } = open();
	const kept = promise.then(n => n);
	await Promise.race([promise, Promise.resolve(1)]);
	finish();
	return `${await valueOf(kept)} ${await valueOf(promise)}`;
}
export async function settled() {
	const { promise, finish } = open();
	const both = Promise.allSettled([promise, Promise.reject("bad")]);
	finish();
	await both;
	return valueOf(promise);
}
