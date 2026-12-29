import type { All, Number3, Pair } from "./first";
declare const second: [All<Pair<Number3, 1>, 2>, All<Pair<Number3, 2>, 2>];
print(second[0], second[1]);
