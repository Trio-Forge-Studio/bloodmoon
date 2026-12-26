export {};
interface Base { last: 1; alpha: 2 }
interface Mid extends Base { mid: 3; early: 4 }
interface Top extends Mid { alpha: 2; top: 5 }
class A { static z = 1; static a = 2; m = 1; k = 2 }
class B extends A { static y = 1; static b = 2; c = 1; m = 2 }
declare const top: Top, inter: Top & { x: 1; a: 2 }, un: Top | Mid, b: B, mapped: { [K in keyof Top]: 1 }, pick: Pick<Top, "top" | "alpha" | "mid">;
const spread = { ...top, own: 1, alpha: 3 };
declare const keys: keyof Top, values: Top[keyof Top], entries: { [K in keyof Top]-?: [K, Top[K]] }[keyof Top];
print(top, inter, un, b, B, mapped, pick, spread, keys, values, entries);
