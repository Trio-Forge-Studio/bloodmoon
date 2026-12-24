// A small tag-based component system for the plain variant: a class per CollectionService tag,
// one instance of it per tagged instance, removed when the tag goes.
import { CollectionService } from "@rbxts/services";
import { Janitor } from "@rbxts/janitor";

export abstract class TagComponent<A extends object = {}, I extends Instance = Instance> {
	readonly janitor = new Janitor();
	attributes: A;

	constructor(readonly instance: I) {
		this.attributes = instance.GetAttributes() as unknown as A;
		this.janitor.Add(
			instance.AttributeChanged.Connect((name) => {
				(this.attributes as Record<string, unknown>)[name] = instance.GetAttribute(name);
			}),
		);
	}

	onStart?(): void;

	setAttribute<K extends keyof A & string>(name: K, value: A[K]) {
		this.instance.SetAttribute(name, value as AttributeValue);
	}

	destroy() {
		this.janitor.Destroy();
	}
}

type ComponentClass<C extends TagComponent<object, I>, I extends Instance> = new (instance: I) => C;

export class ComponentRegistry<C extends TagComponent<object, Instance>> {
	private readonly live = new Map<Instance, C>();

	constructor(
		readonly tag: string,
		private readonly ctor: ComponentClass<C, Instance>,
		private readonly accept: (instance: Instance) => boolean = () => true,
	) {}

	start() {
		for (const instance of CollectionService.GetTagged(this.tag)) this.add(instance);
		CollectionService.GetInstanceAddedSignal(this.tag).Connect((instance) => this.add(instance));
		CollectionService.GetInstanceRemovedSignal(this.tag).Connect((instance) => this.remove(instance));
		return this;
	}

	get(instance: Instance): C | undefined {
		return this.live.get(instance);
	}

	all(): C[] {
		const list = new Array<C>();
		for (const [, component] of this.live) list.push(component);
		return list;
	}

	private add(instance: Instance) {
		if (this.live.has(instance) || !this.accept(instance)) return;
		const component = new this.ctor(instance);
		this.live.set(instance, component);
		component.onStart?.();
	}

	private remove(instance: Instance) {
		const component = this.live.get(instance);
		if (!component) return;
		this.live.delete(instance);
		component.destroy();
	}
}
