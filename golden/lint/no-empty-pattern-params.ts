// rules: no-empty-pattern [{ "allowObjectPatternsAsParameters": true }]
declare const box: { a: { b: number }; list: Array<number> };
declare function use(...args: Array<unknown>): number;

const {} = box;
const [] = box.list;
const { a: {} } = box;
const { a: {}, list: [] } = box;
const { a: {} = {} } = box as { a?: object };
const { a: { b } } = box;
const [[], c] = [[], 1];
({} = box);
([] = box.list);
({ a: {} } = box);
[{}, []] = [{}, []];
[...[]] = [1];
use({}, [], b, c);
function f({}: object) {}
function g([]: Array<number>) {}
function h({}: object = {}) {}
function i({} = { a: 1 }) {}
function j({ a: {} }: { a: object }) {}
const k = ({}: object) => 1;
const l = ({}: object = ({})) => 1;
class Held { public constructor({}: object, [] = [1]) {} public m({}: object) {} }
for (const {} of [box]) use(1);
try { use(1); } catch ({}) { use(2); }
function m(...[]: Array<number>) {}
use(f, g, h, i, j, k, l, m, Held);
type Signature = ({}: object) => void;
interface Holder { m({}: object): void }
use({} as Signature, {} as Holder);
export {};
