import Bolt, { Nut } from "@rbxts/things";
import zulu from "./kinds/apple";
import Beta, { Yard, able } from "./kinds/classes";
import Mike from "./kinds/late";
import Alpha from "./kinds/pear";
import { Zed, echo } from "./kinds/plain";
export declare const both: (value: unknown) => value is zulu | Alpha;
export declare const all: (value: unknown) => value is Mike | Zed | zulu | Alpha | echo;
export declare const packed: (value: unknown) => value is Nut | Bolt | Alpha;
export declare const listed: (value: unknown) => value is (zulu | Alpha | echo)[];
export declare function pick(n: number): Yard | able | Beta;
export declare function choose(n: number, a: Alpha, z: zulu, e: echo, q: Zed, m: Mike, b: Bolt, u: Nut): Mike | Nut | Zed | Bolt | zulu | Alpha | echo;
export declare function made(a: Alpha, z: zulu): {
    first: zulu | Alpha;
    second: (zulu | Alpha)[];
};
