// rules: no-async-promise-executor
declare function use(...args: Array<unknown>): number;

use(new Promise(async (resolve) => resolve(1)));
use(new Promise<number>(async (resolve) => resolve(1)));
use(new Promise(async function (resolve) { resolve(1); }));
use(new Promise((async (resolve) => resolve(1))));
use(new Promise((resolve) => resolve(1)));
use(new Promise((resolve) => (async () => resolve(1))()));
use(new (Promise)(async () => {}));
use(new Array(async () => 1));
{
	class Promise { public constructor(f: () => unknown) { use(f); } }
	use(new Promise(async () => 1));
}
export {};
