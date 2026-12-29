// Components Flamework cannot make the guards of.
interface Mark {
	(target: defined): never;
	_flamework_Decorator: never;
}
/** @metadata intrinsic-component-decorator */
declare const Component: ((settings?: object) => Mark) & { _flamework_Parameters: never };
declare class BaseComponent<A = {}, I = {}> {
	/** @metadata intrinsic-component-attributes */
	attributes: A;
	/** @metadata intrinsic-component-instance */
	instance: I;
}
class Other {}
interface Attributes {
	other: Other;
}

@Component()
class One extends BaseComponent<Attributes> {}

@Component({ attributes: { other: 1 } })
export class Two extends BaseComponent<Attributes> {}

@Component()
class Three extends BaseComponent<{}, Attributes> {}
