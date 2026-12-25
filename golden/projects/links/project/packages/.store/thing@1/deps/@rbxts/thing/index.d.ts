import { Deep } from "@org/deep";
import { near } from "./near";
export declare class Thing {
	deep: Deep;
	near: typeof near;
}
export declare function make(): Thing;
