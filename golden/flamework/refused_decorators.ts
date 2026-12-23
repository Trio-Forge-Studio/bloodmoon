interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Mark {
	(target: defined, key?: string, descriptor?: defined): never;
	_flamework_Decorator: never;
}
/** @metadata flamework:guard flamework:parameter_guards flamework:return_guard */
declare const Guarded: () => Mark;
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): number;
declare const Plain: (count: number) => Mark;

class Other {}
class One {
	@Guarded()
	public field = new Other();
}
class Two {
	@Guarded()
	public method(
		first: number,
		other: Other,
	): void {}
	@Guarded()
	public again(other: Other) {}
}
class Three {
	@Guarded()
	public method(): Other {
		return new Other();
	}
}
class Four {
	@Plain(guard<Other>())
	public field = 1;
	public other = guard<Other>();
}
print(guard<Other>(), guard<Other>());
const later = () => {
	print(guard<Other>());
	print(guard<Other>());
};
