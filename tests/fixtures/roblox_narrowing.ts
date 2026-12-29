// Members of types that are alternatives by the hundred.
export function sized(x: EnumItem) {
	return typeIs(x, "Instance") && x.IsA("BasePart") ? x.Size.X : 1;
}
export function renamed<T extends keyof CreatableInstances>(x: CreatableInstances[T]) {
	return x.GetPropertyChangedSignal("Name");
}
