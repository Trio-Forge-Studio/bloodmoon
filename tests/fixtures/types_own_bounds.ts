// Functions and classes whose bound is made of what they take and give themselves.
type Own<T extends Callback> = (...args: Parameters<T>) => void;
export function passed<T extends Own<T>>(p: Parameters<T>, t: T) {
	t(...p);
	const copy = [...p];
	const more = [1, ...p, 2];
	print(p ? 1 : 2, p || 1, !p, copy.size(), more.size());
	return copy;
}
export function made<T extends new () => InstanceType<T>>(p: InstanceType<T>, t: T) {
	return [p || 1, p ? 1 : 2, new t() || p];
}
class Empty {
	kind = "empty";
}
passed(["a", 2] as never, ((a: string, b: number) => print(a, b)) as never);
print((made(new Empty(), Empty)[0] as Empty).kind);
