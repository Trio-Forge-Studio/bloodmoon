declare function resume(): void;

export async function first() {
	const [ok, value] = Promise.resolve(1)
		.then(value => value + 1)
		.await();
	const [status, rest] = Promise.resolve("a").awaitStatus();
	const both = Promise.resolve(2).await();
	print(ok, value, status === Promise.Status.Resolved, rest, both[0]);
	return Promise.resolve(3).await()[1];
}
export function later() {
	let step!: number;
	let other!: string, plain: number;
	const run = async function () {
		step = 1;
		resume();
		step = 2;
	};
	const promise = run();
	promise.cancel();
	plain = step;
	other = "b";
	return [promise.getStatus(), `${plain}${other}`];
}
export function failed(e: unknown) {
	if (Promise.Error.isKind(e, Promise.Error.Kind.TimedOut)) return e.kind;
	const made = new Promise.Error({ kind: "ExecutionError", trace: "t" });
	return Promise.Error.is(e) ? e.error : made.getErrorChain().size();
}
