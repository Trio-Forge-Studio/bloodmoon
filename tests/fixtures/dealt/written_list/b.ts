import { C } from "./a";
type M = C<number[]>["m"] | C<string[]>["m"];
declare const z: ReturnType<UnionToIntersection<M>>;
if (z[0]) print(1);
