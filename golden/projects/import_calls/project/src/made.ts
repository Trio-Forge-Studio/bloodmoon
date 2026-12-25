import { boxed, given, inner, shaped } from "./makes";
export const box = boxed(1);
export const boxes = [boxed("a"), boxed("b")];
export const shape = shaped();
export const all = given();
export const five = inner();
export const again = import("./again");
export const makes = import("./makes");
