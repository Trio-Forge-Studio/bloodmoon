// What `@Component` is given, declared here as its library does.
interface Mark {
	(target: defined, key?: string, descriptor?: defined): never;
	_flamework_Decorator: never;
}
interface Given {
	_flamework_Parameters: never;
}
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
interface Settings {
	tag?: string;
	defaults?: object;
	attributes?: { [name: string]: unknown };
	instanceGuard?: unknown;
}
/** @metadata intrinsic-component-decorator injectable */
declare const Component: ((settings?: Settings, more?: number) => Mark) & Given;
declare class BaseComponent<A = {}, I extends object = object> {
	/** @metadata intrinsic-component-attributes */
	attributes: A;
	/** @metadata intrinsic-component-instance */
	instance: I;
}
declare const check: (value: unknown) => boolean;
const tag = "Tag";

interface Attributes {
	health: number;
	team?: "red" | "blue";
	"with space": string;
}
interface MoreAttributes extends Attributes {
	speed: number;
	extra: unknown;
}

@Component({ tag: "Enemy", defaults: { health: 100 } })
class Enemy extends BaseComponent<Attributes> {}

@Component()
class Boss extends Enemy {}

@Component({ attributes: { health: check, speed: check }, tag }, 2)
class Checked extends BaseComponent<MoreAttributes> {}

@Component({ "attributes": {}, ...{ tag: id<Enemy>() } })
class Quoted extends BaseComponent {}

class Middle<A extends Attributes, I extends object> extends BaseComponent<A, I> {}

@Component()
class Leaf extends Middle<MoreAttributes, object> {}

@Component()
class Alone {}

@Component({ tag: "x" })
class Own {
	/** @metadata intrinsic-component-attributes */
	attributes = { size: 1 };
	/** @metadata intrinsic-component-instance */
	instance = 1;
}

interface Shape {
	head: string;
}

@Component()
class Shaped extends BaseComponent<{}, Shape> {}

@Component({ instanceGuard: check })
class Guarded extends BaseComponent<{}, Shape> {}

@Component()
class Below extends Shaped {}
