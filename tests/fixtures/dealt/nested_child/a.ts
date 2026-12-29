// Row<string> is taken to fit, and leaves behind that its child does.
// known: a fit that was only assumed at the limit is kept for what is inside
export interface Row<T> { value: T; children: Row<T[]> }
export interface View<T> { value: string | string[]; children: View<T[]> }
declare const root: Row<string>;
declare function pick(y: View<string>): number;
declare function pick(y: unknown): string;
export const a = pick(root);
