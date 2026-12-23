interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;

class Shop {
	public price = 3;
}
guard<Shop>();
guard<{ shop: Shop }>();
guard<Shop[]>();
