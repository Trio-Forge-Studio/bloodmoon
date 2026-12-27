// By the modules that pass a module on under a name.
import * as t from "./deep";

export const made = () => t.shapes.make();
export const sized = () => t.shapes.size();
export const kind = () => t.shapes.Shape;
export const rest = () => t.shapes.other();
