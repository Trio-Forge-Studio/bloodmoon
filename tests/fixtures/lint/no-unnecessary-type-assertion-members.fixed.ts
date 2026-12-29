// rules: @typescript-eslint/no-unnecessary-type-assertion
// fixes differ: a member that only the assertion takes away is there again without it
interface Plain { width: number; pixels: buffer }
interface Late { width: number; pixels?: buffer; finish?: () => buffer }
interface Bare { width: number }
declare const either: Plain | Late;
declare const maybe: Plain | Late | undefined;
declare const late: Late;
declare const lateOrNot: Late | undefined;
declare const bare: Plain | Bare;
declare const plain: Plain;
declare const same: Late | Plain;
declare function take(late: Late | undefined): void;

const a = either as Late;
const b = maybe;
const c = late;
const d = lateOrNot;
const e = bare;
const f = plain as Bare;
const g = either;
const h = same;
const i = (maybe)?.finish;
const j = [either] as Array<Late>;
const k = { l: either };
const l = lateOrNot;
take(maybe);
const m: Late = either;
print(a, b, c, d, e, f, g, h, i, j, k, l, m);
