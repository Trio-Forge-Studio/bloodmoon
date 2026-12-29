import { firsts } from "./a";
import { second, seconds } from "./b";
export function use() { return [[second].map(s => s.of(seconds())), [firsts].map(f => f())] as const; }
export const wrong: boolean = use();
