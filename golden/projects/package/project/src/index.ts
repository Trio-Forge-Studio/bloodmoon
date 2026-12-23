import Maid from "@rbxts/maid";
import { round } from "@rbxts/shapes";
import { deep } from "@rbxts/shapes/out/deep";
import { thing } from "@other/thing";
import { part } from "./inner/part";
export const maid = new Maid();
print(round(1), deep, thing, part);
export * from "./inner/part";
