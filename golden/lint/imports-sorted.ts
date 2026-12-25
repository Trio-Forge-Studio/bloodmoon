// rules: simple-import-sort/imports, simple-import-sort/exports
import "effect";

import a from "a";
import { b, c } from "b"; // of b

import near from "./near";
export * from "a";
export { d, e } from "b";
export { a, b };
export { c as default };
