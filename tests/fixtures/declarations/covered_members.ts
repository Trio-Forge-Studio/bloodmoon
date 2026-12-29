// Which members of a union stay, when several cover each other. Of two that are alike the first in TypeScript's order stays,
// and neither when a third covers both. The parameters name them in each order.
interface Alike1 { a: number; b: string }
interface Alike2 { a: number; b: string }
interface Wide { a: number }
interface Wider {}
interface Other { z: boolean }
declare const n: number;

export const two12 = (x: Alike1, y: Alike2) => (n > 0 ? x : y);
export const two21 = (x: Alike1, y: Alike2) => (n > 0 ? y : x);

export const three123 = (x: Alike1, y: Alike2, w: Wide) => [x, y, w];
export const three132 = (x: Alike1, y: Alike2, w: Wide) => [x, w, y];
export const three213 = (x: Alike1, y: Alike2, w: Wide) => [y, x, w];
export const three231 = (x: Alike1, y: Alike2, w: Wide) => [y, w, x];
export const three312 = (x: Alike1, y: Alike2, w: Wide) => [w, x, y];
export const three321 = (x: Alike1, y: Alike2, w: Wide) => [w, y, x];

// The two alike and one below them, which was covered first.
interface Under1 extends Alike1 { c: number }
interface Under2 extends Alike2 { c: number }
export const under12 = (x: Alike1, y: Alike2, u: Under1, v: Under2) => [x, y, u, v];
export const under21 = (u: Under2, v: Under1, y: Alike2, x: Alike1) => [u, v, y, x];
export const underLate = (y: Alike2, u: Under1, x: Alike1) => [y, u, x];

// What covered the last one goes itself, and something else covers the next.
export const chain = (x: Alike1, y: Alike2, w: Wide, v: Wider, o: Other) => [o, x, w, y, v];
export const apart = (x: Alike1, y: Alike2, o: Other) => [x, o, y];

// Classes alike in everything cover each other only when one extends the other.
class Same1 { a = 1; b = "" }
class Same2 { a = 1; b = "" }
class Below extends Same1 {}
export const classes = (x: Same1, y: Same2, z: Below) => [z, y, x];
export const classesAndWide = (x: Same1, y: Same2, z: Below, w: Wide) => [z, y, w, x];

// A property with one value tells them apart before anything else is compared.
interface Red { kind: "red"; a: number }
interface Red2 { kind: "red"; a: number }
interface Blue { kind: "blue"; a: number }
export const kinds = (x: Red, y: Red2, z: Blue) => [z, y, x];
export const kindsAndWide = (x: Red, y: Red2, z: Blue, w: Wide) => [z, y, w, x];

// A type parameter whose bound is a union.
export function bound<T extends Alike1 | Other>(t: T, x: Alike1, o: Other, w: Wide) { return [t, x, o, w]; }
export function boundLast<T extends Alike1 | Other>(t: T, x: Alike2, o: Other, y: Alike1) { return [y, o, x, t]; }
