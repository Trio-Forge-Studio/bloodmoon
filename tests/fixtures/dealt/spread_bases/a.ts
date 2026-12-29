// An interface that extends a Map, and that this file never looks into.
import type { Scores } from "./b";
export function copy(value: Scores | { score: number }) {
    return { ...value };
}
