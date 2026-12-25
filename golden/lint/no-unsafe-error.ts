// rules: @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unnecessary-type-assertion
// What a name that means nothing leaves is told apart from an `any` that somebody wrote.
import { gone, Gone } from "./gone";
declare const lost: Missing;
declare const of: MissingOf<string>;
declare const list: Array<Missing>;
declare const pair: [Missing, number];
declare const held: { lost: Missing; any: any; deep: { lost: Missing } };
declare const both: Missing | string;
declare const waits: Promise<Missing>;
declare const plain: any;
declare function takes(this: void, a: string, b?: number): void;
declare function takesAll(this: void, ...a: Array<string>): void;
declare function takesLost(this: void, a: Missing): void;
declare function takesLists(this: void, a: Array<string>): void;
declare function takesUnknown(this: void, a: unknown): void;
declare function gives(this: void): Missing;
declare class Box extends MissingBase { own: number; lost: Missing }
declare const box: Box;
declare function over(this: void, a: string): void;
declare function over(this: void, a: number, b: string): void;

lost();
of();
nowhere();
gone();
gives()();
held.lost();
lost.a.b();
new lost();
new Nowhere();
new Gone();
lost`x`;
plain`x`;
both();

lost.a;
lost.a.b;
lost[1];
of.a;
gone.a;
nowhere.a;
held.lost.a;
held.any.a;
held[lost];
held[plain];
lost[lost];
list[0].a;
box.other;
box.lost.a;
gives().a;
lost?.a;
(lost as string).size();

takes(lost);
takes(of);
takes(plain);
takes("", lost);
takes(nowhere);
takes(gone);
takes(...lost);
takes(...list);
takes(...pair);
takes(both);
takesAll(...list);
takesAll(lost, plain);
takesLost(plain);
takesLost(lost);
takesLists(list);
takesUnknown(lost);
takes(...plain);
takes(plain, "");
takes(1, plain);
takes("", 1, plain);
takes(...pair, plain);
over(plain, lost);
over(plain, 1);
over(lost, plain, plain);
over(...list);
box(...lost, plain);
new Box(...lost, plain);

const a1 = lost;
const a2: string = lost;
const a3: unknown = lost;
const a4 = nowhere;
const a5 = gone;
const a6: Array<string> = list;
const a7 = [...lost, ...list];
const [a8] = pair;
const [a9] = list;
const { lost: b1, any: b2, deep: { lost: b3 } } = held;
const b4: Missing = plain;
const b5: Missing = "";
const b6 = { a: lost, b: nowhere };
const b7: { a: string } = { a: lost };
const b8 = gives();
const b9 = lost.a;
const c1 = lost + 1;
const c2 = lost ?? "";
let c4 = "";
c4 = lost;
[c4] = pair;
function c5(a = lost, { b = lost }: { b?: string } = {}) { return [a, b]; }

function r1() { return lost; }
function r2(): string { return lost; }
function r3(): Missing { return lost; }
function r4(): Missing { return plain; }
function r5() { return nowhere; }
function r6() { return list; }
function r7(): Array<string> { return list; }
async function r8() { return lost; }
async function r9() { return waits; }
function s1(): unknown { return lost; }
function s3<T extends Missing>(a: T) { return a; }
const s4 = () => gone;
const s5 = () => lost.a;

const t1 = lost as string;
const t2 = lost as Missing;
const t3 = lost as any;
const t4 = lost!;
const t5 = plain as Missing;
const t6 = "" as Missing;
takes(lost as string);
takes(lost as any);
takesLost("" as Missing);
const t7: string = lost as string;
