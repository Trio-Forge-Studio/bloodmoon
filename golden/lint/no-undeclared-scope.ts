import { Players } from "@rbxts/services";
import type { Element } from "@rbxts/react";
import { Flamework } from "@flamework/core";
import type { Modding } from "@flamework/core";
import Default from '@halcyon/bootstrap';
import * as All from "@halcyon/bootstrap/out/server";
import "@flamework/components";
import { type OnStart, OnTick } from "@flamework/core"
import {} from "@types/node";
import lodash from "lodash";
import { near } from "./near";
import { far } from "../far/@scope/a";
import { alias } from "@shared/bar";
import { plain } from "plain/bar";
import { gone } from "@missing/package";
import { bare } from "@flamework";
import { empty } from "@/components";
import { inner } from "package/@scope/a";
import { escaped } from "@flamework/core";
import { upper } from "@RBXTS/services";
import old = require("@flamework/core");
import name = Flamework.Name;

export { OnInit } from "@flamework/core";
export { Workspace } from "@rbxts/services";
export type { OnRender } from "@flamework/core";
export * from "@flamework/core";
export * as Space from "@halcyon/bootstrap";
export * from "@rbxts/types";
export * from "@missing/package";
export { Players };
export { Element };

export async function later(scope: string) {
	const a = await import("@flamework/core");
	const b = import("@rbxts/services");
	const c = import(("@flamework/core"));
	const d = import(`@flamework/core`);
	const e = import(scope);
	const f = require("@flamework/core");
	const g: import("@flamework/core").Modding = undefined!;
	import("@missing/package").then(() => {});
	return [a, b, c, d, e, f, g];
}
export const used = [Default, All, lodash, near, far, alias, plain, gone, bare, empty, inner, escaped, upper, old, name, OnTick];
export type Used = [Modding, OnStart];

declare module "@flamework/core" {
	export * from "@flamework/other";
}
