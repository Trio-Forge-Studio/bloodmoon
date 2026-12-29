// A list, a text or a map goes where a type asks for only one of its methods. Behind that type nothing says what it is.
const count = <T extends { size(): number }>(value: T) => value.size();
interface Pushes {
	push(value: number): number;
}
const list = [1, 2];
const pushes: Pushes = list;
const [counted] = pcall(() => count(list));
print("a list:", counted);
const [text] = pcall(() => count("abc"));
print("a text:", text);
const [map] = pcall(() => count(new Map([["a", 1]])));
print("a map:", map);
const [pushed] = pcall(() => pushes.push(3));
print("push:", pushed, list.size());
// An object of the program's own has the method.
print("an object:", count({ size: () => 4 }));
// The type of the list itself says what it is.
const own = (value: readonly number[]) => value.size();
print("its own type:", own([1, 2]));
export {};
