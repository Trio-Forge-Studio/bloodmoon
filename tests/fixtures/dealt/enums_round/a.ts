import { K } from "./b";
import { B, Written as Other } from "./b";

// Members that lead back to themselves have no value, whichever of them is asked for first.
export enum A { X = B.X, Y = 5, Z = B.Y, Last = B.Z }
export const enum Written { X = Other.X, Y = 5 }
export const J = K;
export enum OfConst { X = J, Y }
