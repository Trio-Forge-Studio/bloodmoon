export function f(/** p */ a: number, /** q */ b: string, c: /* z */ number) {}
/** x */ export const x = 1, y = 2;
export class C { constructor(/** p */ public a: number, /** r */ c = 1) {} }
export function g({ a, b = 1, }: { a: number; b?: number }, [c, , [d /* , */], ]: any[], { e /* , */ }: { e: 1 }, { ...f }: {}) {}
export const h = ({ a, b, }: { a: number; b: number }) => a + b;
