// The error of a value that does not fit names the line of the author, however small the functions are that find it. Luau puts
// such functions into their caller when it optimizes: `packages/library/run.mjs` runs this at level 1 and at level 2.
import { toBuffer } from "bloodmoon";
import type { u8 } from "bloodmoon";

let line = 0;
function refuses(run: () => void, why: string) {
	const [ok, said] = pcall(run);
	const whole = `:${line + 1}: ${why}`;
	assert(!ok && tostring(said).sub(-whole.size()) === whole, `${said}, and not ${whole}`);
}

interface One {
	n: u8;
}
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<One>({ n: 256 });
}, "n: 256 does not fit in u8");

// Two that hold each other. The functions of `B` are the smallest there can be.
interface A {
	n: u8;
	b?: B;
}
interface B {
	a?: A;
}
const wrong: A = { n: 256 };
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<A>({ n: 1, b: { a: wrong } });
}, "A.n: 256 does not fit in u8");
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<A>({ n: 1, b: { a: { n: 1, b: { a: wrong } } } });
}, "A.n: 256 does not fit in u8");
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<B>({ a: wrong });
}, "A.n: 256 does not fit in u8");
// What tells the size is the first to see one that never ends.
const endless: B = {};
endless.a = { n: 1, b: endless };
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<B>(endless);
}, "B: more than 1000 inside each other");
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<A>(endless.a!);
}, "A: more than 1000 inside each other");

// One that holds itself, alone and in another one.
interface Chain {
	n: u8;
	next?: Chain;
}
const chain: Chain = { n: 1, next: { n: 1, next: { n: 256 } } };
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<Chain>(chain);
}, "Chain.n: 256 does not fit in u8");
const round: Chain = { n: 1 };
round.next = round;
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<Chain>(round);
}, "Chain: more than 1000 inside each other");
interface Holder {
	chain?: Chain;
}
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<Holder>({ chain: { n: 256 } });
}, "Chain.n: 256 does not fit in u8");
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<Array<Chain>>([{ n: 1 }, { n: 256 }]);
}, "Chain.n: 256 does not fit in u8");
refuses(() => {
	line = debug.info(1, "l")[0];
	toBuffer<Holder>({ chain: round });
}, "Chain: more than 1000 inside each other");
