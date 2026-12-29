import "./a";
type Last<T> = UnionToIntersection<T extends unknown ? () => T : never> extends () => infer R ? R : never;
declare const z: Last<number[] | boolean[]>;
if (z[0]) print(1);
