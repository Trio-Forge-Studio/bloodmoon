// The texts of a tagged template: JavaScript gives the function the same list each time.
let previous: TemplateStringsArray | undefined;
function same(texts: TemplateStringsArray) {
	const is = previous === texts;
	previous = texts;
	return is;
}
const draw = () => same`HP`;
print("first:", draw());
print("again:", draw());
export {};
