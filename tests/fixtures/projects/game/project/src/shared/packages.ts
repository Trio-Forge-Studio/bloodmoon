import Maid, { type Task } from "@rbxts/maid";
import { round, square } from "@rbxts/shapes";
import * as Whole from "@rbxts/whole";
import whole = require("@rbxts/whole");
import { deep } from "@rbxts/shapes/out/deep";

const task: Task = () => print("done");
new Maid().give(task);
print(round(1), square(2), Whole.version, whole.version, deep);
export { round } from "@rbxts/shapes";
