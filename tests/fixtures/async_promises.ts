declare const pn: Promise<number>;
declare const maybe: Promise<number> | undefined;
declare function find(x: number): string | undefined;

const made = new Promise<number>((resolve, reject, onCancel) => {
	onCancel(() => print("cancelled"));
	if (math.random() > 0.5) resolve(1);
	reject("no");
});
const empty = new Promise<void>(resolve => resolve());
async function chained(): Promise<number> {
	return new Promise<number>(resolve => resolve(pn));
}

pn.then(x => print(x + 1));
pn.andThen(x => print(x + 1)).catch(e => print(e));
pn.tap(print).finally(() => print("done"));
maybe?.then(x => print(x));
maybe?.cancel();
print(pn.expect() + 1, pn.getStatus() === "Started", Promise.Status.Resolved);
Promise.delay(1).andThenReturn("a").timeout(2, "late");
// Not a function of Roblox's own, so `find()` needs no parentheses.
print(Promise.reject(find(1)), Promise.race([pn, pn]), Promise.try(() => 1));
const list = [pn, made];
print(Promise.some(list, 1), empty, chained, Promise);
