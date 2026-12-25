// rules: @typescript-eslint/no-floating-promises [{ "checkThenables": true, "ignoreIIFE": true, "ignoreVoid": false }]
declare const p: Promise<number>;
declare const maybe: Promise<number> | undefined;
declare const list: Array<Promise<number>>;
declare const pair: [number, Promise<number>];
declare const frozen: ReadonlyArray<Promise<number>>;
declare const handler: (reason: unknown) => number;
declare const like: PromiseLike<number>;
declare const a: boolean;
declare function make(): Promise<number>;
declare function several(): LuaTuple<[number, Promise<number>]>;
interface Own<T> extends Promise<T> { own: number }
declare const own: Own<number>;
declare const obj: { make?: () => Promise<number>; catch(f: () => void): Promise<number> };
let v: Promise<number>;

make();
p;
(make());
maybe;
list;
frozen;
pair;
several();
own;
like;
void make();
v = make();
a ? make() : 1;
a ? make().catch(handler) : make();
a && make();
maybe ?? make();
make(), p.catch(handler);
p.catch(handler), 1;
p.catch();
p.catch(undefined);
p.catch(handler);
p.then(handler);
p.then(handler, handler);
p.then(handler, undefined);
p.andThen(handler);
p.andThen(handler, handler);
p.finally(() => 1);
p.catch(handler).finally(() => 1);
p.tap(handler);
p.cancel();
p.await();
p.expect();
p.timeout(1);
obj.make?.();
obj.catch(() => {});
p["catch"](handler);
p.catch(...[handler]);
Promise.all(list);
Promise.delay(1);
new Promise<void>((resolve) => resolve());
(async () => 1)();
(async function () { return 1; })();
(() => void make())();
(() => !make())();
make() as unknown;
make()!;
make() as Promise<number>;
async function inside() {
	make();
	await make();
	await list;
	await Promise.all(list);
}
function generic<T extends Promise<number>>(t: T, u: T | number) {
	t;
	u;
}
export { inside, generic, v };
