export interface Other { o: 1 }
export interface Al<T extends 'x' | "y"> { v: T; w: 'x' }
export const s1 = { a: 1 };
export namespace N { export interface T { t: 1 } export const v = 1; export namespace M { export type U = 1 | "u"; } }
export enum E { A, B }
