// `Promise.allSettled` waits for the promises that the list had, and takes their failures.

/** A promise that is done when `finish` is called. */
function open(value: number) {
	let finish!: () => void;
	const promise = new Promise<number>(resolve => (finish = () => resolve(value)));
	return { promise, finish };
}

export async function growing() {
	const [first, second] = [open(1), open(2)];
	const list = [first.promise, second.promise];
	const all = Promise.allSettled(list);
	list.push(open(3).promise);
	first.finish();
	second.finish();
	return (await all).size();
}

export async function shrinking() {
	const [first, second] = [open(1), open(2)];
	const list = [first.promise, second.promise];
	const all = Promise.allSettled(list);
	list.pop();
	let size = 0;
	all.then(states => (size = states.size()));
	first.finish();
	const early = size;
	second.finish();
	await all;
	return [early, size];
}

// Nothing warns of the failure, now or later.
Promise.allSettled([Promise.reject("bad") as Promise<number>, Promise.resolve(1)]).then(states => print("settled", states.size()));
