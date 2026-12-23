import { Modding } from "@flamework/core";
import type { Listener } from "../types";
export class Emitter<T extends unknown[]> {
	private readonly listeners = new Set<Listener<T>>();
	connect(callback: Listener<T>) { this.listeners.add(callback); return () => { this.listeners.delete(callback); }; }
	fire(...args: T) { for (const l of this.listeners) (l as Callback)(...args); }
}
/** @metadata macro */
export function name_of<T>(value: T, id?: Modding.Generic<T, "id">): string { return id!; }
