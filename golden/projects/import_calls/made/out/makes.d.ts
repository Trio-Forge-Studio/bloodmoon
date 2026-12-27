import Box = require("./box");
import type Shape = require("./shape");
import call = require("./call");
import merged = require("./merged");
import Space = require("./space");
import * as names from "./names";
export declare const boxed: <T>(value: T) => Box<T>;
export declare const shaped: () => Shape;
export declare const given: () => {
    call: typeof call;
    merged: typeof merged;
    Space: typeof Space;
    names: typeof names;
};
export declare const inner: () => Space.Five;
