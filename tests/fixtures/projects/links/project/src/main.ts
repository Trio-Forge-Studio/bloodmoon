/// <reference types="globals" />
import { Deep } from "@org/deep";
import { make, Thing } from "@rbxts/thing";
import { near } from "@rbxts/thing/near";

const thing: Thing = make();
const deep: Deep = thing.deep;
const more: More = { more: near };
print(deep.say(), more.more, VERSION, new Deep());
