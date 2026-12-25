class A1 { a = 1; }
class A2 { a = 2; }
class A3 { a = 3; }
export { A1 as default, A1, A1 as B1 };
export { A2 as B2, A2 };
export { A2 as C2 };
export { A3 };
export { A3 as B3 };
export class A5 { a = 5; }
export { A5 as B5 };
export { A6 as B6 };
export class A6 { a = 6; }
export { f7 as g7 };
export namespace f7 { export class Q { q = 1; } }
export { one as two };
export function one() { return 1; }
export const all = {} as { a: A1; b: A2; c: A3; e: A5; f: A6; g: f7.Q; h: typeof A1; i: typeof A2; j: typeof f7.Q; k: typeof one };
