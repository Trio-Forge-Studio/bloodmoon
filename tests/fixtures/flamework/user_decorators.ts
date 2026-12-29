// Macros that are decorators, or stand in one, on classes that Flamework describes and others.
import { Modding, Reflect } from "@flamework/core";
import { BaseComponent, Component } from "@flamework/components";

type Parts<T extends Item<any, any, any>> = T extends Item<infer A, infer I, infer D> ? [A, I, D] : never;

interface Asked<T extends Item = Item> {
	attributes: Required<{ [K in keyof Parts<T>[0]]: Modding.Generic<Parts<T>[0][K], "guard"> }>;
	instance: Modding.Generic<Parts<T>[1], "guard">;
	data: Modding.Generic<Parts<T>[2], "guard">;
}

/**
 * Registers an item.
 * @metadata reflect identifier flamework:implements flamework:parameters injectable macro
 */
export const Sold = <T extends Item>(config?: { tag?: string }, asked?: Modding.Many<Asked<T>>) => {
	return (target: abstract new (...args: never[]) => T) => Reflect.defineMetadata(target, config?.tag ?? "none", asked);
};
/** @metadata macro */
function id<T>(meta?: Modding.Generic<T, "id">): string {
	return meta as never;
}
/** @metadata macro */
function Named<T>(meta?: Modding.Generic<T, "id">, text?: Modding.Generic<T, "text">) {
	return (target: object) => print(target, meta, text);
}
/** @metadata macro */
function Kept<T>(meta?: Modding.Generic<T, "guard">) {
	return (target: object, key: string) => print(target, key, meta);
}
/** Not one, but it may hold some. */
function Tagged(tag: string) {
	return (target: object) => print(target, tag);
}
function Marked(tag: string) {
	return (target: object, key: string) => print(target, key, tag);
}
function from(tag: string) {
	print(tag);
	return class {
		public tag = tag;
	};
}

@Component()
export abstract class Item<A extends object = {}, I extends Instance = Instance, D extends {} = {}> extends BaseComponent<A, I> {
	protected abstract data(): D;
}

@Sold({ tag: "plain" })
export class Plain extends Item<{}, Instance> {
	protected data() {
		return {};
	}
}

@Sold({ tag: id<Plain>() })
export class Filled extends Item<{ size: number; title?: string }, Part, { gold: number }> {
	protected data() {
		return { gold: 1 };
	}
}

// Beside one of Flamework's own, before and after it.
@Named<Plain>()
@Component({ tag: "both" })
@Tagged(id<Filled>())
export class Both extends BaseComponent<{ count: number }> {
	@Kept<number>()
	public first = 1;

	@Marked(id<Plain>())
	public second = id<Filled>();

	@Kept<{ at: Vector3 }>()
	@Marked("third")
	public third() {}
}

// One that Flamework says nothing of.
@Named<Plain>()
@Tagged(id<Filled>())
export class Bare {
	@Kept<string>()
	public first = "a";

	@Marked(id<Plain>())
	public second() {}
}

// What a class extends is only looked at in one that Flamework says nothing of.
@Tagged("near")
export class Near extends from(id<Plain>()) {}

/** @metadata reflect identifier */
export class Far extends from(id<Plain>()) {}
