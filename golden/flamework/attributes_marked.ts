// Attributes whose types are marked by a unique symbol, as the interface `Boolean` is.
interface Mark {
	(target: defined, key?: string, descriptor?: defined): never;
	_flamework_Decorator: never;
}
interface Given {
	_flamework_Parameters: never;
}
interface Settings {
	tag?: string;
	defaults?: object;
	attributes?: { [name: string]: unknown };
	instanceGuard?: unknown;
}
/** @metadata intrinsic-component-decorator injectable */
declare const Component: ((settings?: Settings, more?: number) => Mark) & Given;
declare class BaseComponent<A = {}, I extends Instance = Instance> {
	/** @metadata intrinsic-component-attributes */
	attributes: A;
	/** @metadata intrinsic-component-instance */
	instance: I;
}

interface Attributes {
	Open: Boolean;
	Label?: string;
	Locked?: Boolean;
}

@Component({ tag: "Door", defaults: { Open: false } })
class Door extends BaseComponent<Attributes, BasePart> {}
