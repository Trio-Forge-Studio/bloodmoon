// An interface made of a list's type, with a `size` of its own: the call is taken for one of a method that the list has.
interface List extends Omit<Array<number>, "push"> {
	size(): number;
}
const list: List = [2, 3];
print(pcall(() => list.size())[0]);
print((list as unknown as Array<number>).size());
export {};
