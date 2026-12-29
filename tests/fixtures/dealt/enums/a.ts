// Two enums that need each other, while each member has its value.
import { B } from "./b"; export enum A { X = 1, Y = B.X }
