// What a program says about the members of a class as a whole. By hand.

/** The names of the properties that a value of a class has. */
type PropertyNames<T extends RBXObject> = {
	[K in keyof T]-?: K extends "Changed" | `_nominal_${string}` ? never : T[K] extends Callback | RBXScriptSignal ? never : K;
}[keyof T];
/** The names of an instance's properties. */
type InstancePropertyNames<T extends Instance> = PropertyNames<T>;
/** The names of an instance's methods and callbacks. */
type InstanceMethodNames<T extends Instance> = { [K in keyof T]-?: T[K] extends Callback ? K : never }[keyof T];
/** The names of an instance's events. */
type InstanceEventNames<T extends Instance> = { [K in keyof T]-?: T[K] extends RBXScriptSignal ? K : never }[keyof T];

/** An instance's properties alone. */
type InstanceProperties<T extends Instance> = { [K in InstancePropertyNames<T>]: T[K] };
/** An instance's events alone. */
type InstanceEvents<T extends Instance> = { [K in InstanceEventNames<T>]: T[K] };
/** The properties of an instance that a program may set. */
type WritableInstanceProperties<T extends Instance> = WritableProperties<InstanceProperties<T>>;
