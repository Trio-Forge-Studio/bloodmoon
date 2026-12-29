// A method that is written out where it is called stays the library's, also when the program puts another in its place.
const list = [1];
list.push = function (this: defined[]) {
	return 12;
};
print("replaced:", list.push(2));
export {};
