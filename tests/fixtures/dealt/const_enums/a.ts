// The same with const enums, where it is an error too.
import { B } from "./b"; export const enum A { X = 1, Y = B.X }
