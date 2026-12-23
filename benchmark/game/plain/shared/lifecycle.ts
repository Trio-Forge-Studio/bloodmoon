// What the plain variant has in place of Flamework: lifecycle interfaces, and a function that
// runs them in order once everything is constructed.
import { RunService } from "@rbxts/services";
import { Logger } from "./util/logger";

export interface OnInit {
	onInit(): void | Promise<void>;
}

export interface OnStart {
	onStart(): void;
}

export interface OnTick {
	onTick(dt: number): void;
}

export interface OnRender {
	onRender(dt: number): void;
}

const log = new Logger("lifecycle");

function has<K extends string>(value: object, key: K): value is { [P in K]: (...args: never[]) => unknown } {
	return typeIs((value as Record<string, unknown>)[key], "function");
}

export function keysOf<T extends object>(value: T): Array<keyof T & string> {
	const keys = new Array<keyof T & string>();
	for (const [key] of pairs(value)) keys.push(key as keyof T & string);
	return keys;
}

/** Calls `onInit` on each provider in order, waiting for each, then `onStart` on each in its own thread. */
export function ignite(providers: ReadonlyArray<object>) {
	for (const provider of providers) {
		if (has(provider, "onInit")) {
			const result = (provider as OnInit).onInit();
			if (Promise.is(result)) result.expect();
		}
	}
	for (const provider of providers) {
		if (has(provider, "onStart")) {
			task.spawn(() => {
				const [ok, problem] = pcall(() => (provider as OnStart).onStart());
				if (!ok) log.error(`onStart of ${tostring(provider)} failed:`, problem);
			});
		}
	}
	const ticking = providers.filter((p): p is OnTick & object => has(p, "onTick"));
	if (!ticking.isEmpty()) RunService.Heartbeat.Connect((dt) => ticking.forEach((p) => p.onTick(dt)));
	if (RunService.IsClient()) {
		const rendering = providers.filter((p): p is OnRender & object => has(p, "onRender"));
		if (!rendering.isEmpty()) RunService.RenderStepped.Connect((dt) => rendering.forEach((p) => p.onRender(dt)));
	}
}
