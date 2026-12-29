import { D } from "@rbxts/round";
export const ofD = (v: D) => v;
export type KeysD = keyof D;
export const madeD = new D();
export class MyD extends D { mine = 1; }
export const isD = (v: unknown) => v instanceof D;
