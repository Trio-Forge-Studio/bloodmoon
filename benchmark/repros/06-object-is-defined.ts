// `object` is assignable to `defined`, so the array methods take a list of objects.
interface OnTick {
	onTick(dt: number): void;
}

export function ticking(providers: ReadonlyArray<object>) {
	return providers.filter((p): p is OnTick & object => typeIs((p as { onTick?: unknown }).onTick, "function"));
}
