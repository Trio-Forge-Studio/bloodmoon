import { bag, call, choose, chosen, further, names, pair, reader, row } from "@rbxts/rows";

export const first = row();
export const second = further();
export const third = pair("a");
export const fourth = reader.tell();
export const fifth = choose(chosen);
export const list = [...names()];
export const entries = [...bag()];
call(() => $tuple(1, 2));
