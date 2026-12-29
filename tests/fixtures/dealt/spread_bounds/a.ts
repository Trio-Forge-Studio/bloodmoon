// The bound of a type parameter inside an intersection is an interface that extends a Map, and nothing here looks into it.
import type { Scores } from "./b";
export function copy<T extends Scores>(value: T & { more: number }) {
    return { ...value };
}
