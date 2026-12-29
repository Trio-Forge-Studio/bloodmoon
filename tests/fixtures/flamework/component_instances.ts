// The guards of instances that `@Component` adds.
interface Mark {
	(target: defined): never;
	_flamework_Decorator: never;
}
/** @metadata intrinsic-component-decorator */
declare const Component: ((settings?: object) => Mark) & { _flamework_Parameters: never };
declare class BaseComponent<A = {}, I extends Instance = Instance> {
	/** @metadata intrinsic-component-attributes */
	attributes: A;
	/** @metadata intrinsic-component-instance */
	instance: I;
}

@Component()
class Any extends BaseComponent {}

class Middle<I extends BasePart> extends BaseComponent<{}, I> {}

@Component()
class Leaf extends Middle<BasePart> {}

@Component()
class PartOnly extends BaseComponent<{}, Part> {}

@Component({ instanceGuard: 1 })
class Guarded extends BaseComponent<{}, Part> {}

@Component()
class WithChild extends BaseComponent<{}, Part & { Head: Part }> {}

@Component()
class Below extends PartOnly {}
