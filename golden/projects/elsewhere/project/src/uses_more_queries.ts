import { q } from "./renamed";
export const q1 = q;
export function q2() { return { ...q }; }
export class Q3 { a = q; b(x = q.a) { return q.e; } }
