// Enums of the program: guards check for the values, identifiers use the names.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
enum Color {
	Red,
	Green = 5,
	Blue,
}
enum Text {
	A = "a",
	B = "é\"",
}
enum Mixed {
	Zero,
	Word = "word",
	Minus = -2,
	Half = 0.5,
}
enum One {
	Only = 3,
}
const enum Fixed {
	X = 1 << 3,
	Y = X + 1,
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;

guard<Color>();
guard<Color.Green>();
guard<Text>();
guard<Text.B | undefined>();
guard<Mixed>();
guard<One>();
guard<Fixed>();
guard<Color.Red | Color.Blue>();
guard<Color | string>();
guard<{ color: Color; text?: Text.A }>();
id<Color>();
id<Color.Red>();
id<One>();
id<typeof Color>();
