// A spread of an enum has its names and not its numbers.
enum Color {
	Red = 1,
}
const colors = { ...Color };
print("by name:", colors.Red);
print("by number:", colors[1]);
export {};
