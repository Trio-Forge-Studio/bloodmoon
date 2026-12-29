// Nothing checks what is declared here, as in a package. So this shows on one core too.
export interface Packaged extends LuaTuple<[number, string]> {}
export interface Spread extends LuaTuple<[number, string]> {}
export interface Taken extends LuaTuple<[number, string]> {}
interface Base extends LuaTuple<[number, string]> {}
export interface Further extends Base {}
interface Under extends LuaTuple<[number, string]> {}
interface Chosen extends Under {}
export type Of<T> = T extends string ? Chosen : never;
interface Late extends LateBase {}
interface LateBase extends LuaTuple<[number, string]> {}
export type OfLate<T> = T extends string ? Late : never;
