// rules: @typescript-eslint/triple-slash-reference
/// <reference path="./globals.d.ts" />
/// <reference types="@rbxts/types" />
/// <reference types='foo' />
///<reference types = "bar"/>
/// <reference   lib="es5" />
/// <reference no-default-lib="true"/>
//// <reference path="./four.d.ts" />
// <reference path="./two.d.ts" />
/* / <reference path="./block.d.ts" /> */
/// <amd-module name="x" />
/// <reference path="a" /> and "more"
import "@rbxts/types";
import foo from "foo";
import type { f } from "foo";
import bar = require("bar");
import lib from "es5";
import own = foo.bar;
/// <reference path="./late.d.ts" />
/// <reference types="late" />
import "late";
declare module "m" {
	import x from "foo";
	export default x;
}
export * from "foo";
print(foo, bar, lib, own);
export type { f };
