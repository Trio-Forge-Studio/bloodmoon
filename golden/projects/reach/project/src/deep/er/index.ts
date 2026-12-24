import { far, later, main, shape } from "../../make";
import * as shapes from "../../shapes";

export const a = far();
export const b = later();
export const c = shape();
export const d = { far: far(), shape: shape() };
export const e = shapes.Kind.Deep;
