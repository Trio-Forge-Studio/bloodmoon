import { A, J, Written as Other } from "./a";

export enum B { X = A.X, Y = A.Y, Z = Q, Q = 1, Next = A.X, Lost }
export const enum Written { X = Other.X, Y }
export const K = J;
