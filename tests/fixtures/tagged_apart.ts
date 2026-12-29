// A tag that is read from an object and then called apart from it, and templates that follow each other.
const texts = {
	size(this: void, parts: TemplateStringsArray, ...values: number[]) {
		return parts.size() + values.size();
	},
	first(this: void, parts: TemplateStringsArray) {
		return parts[0];
	},
};

print((0, texts.first)`alone`);
let count = 0;
print((0, texts.size)`a${count++}b${count++}`, count);
(0, texts.size)`dropped${count++}`;
print(count);

const chain = (parts: TemplateStringsArray) => (more: TemplateStringsArray) => `${parts[0]}${more[0]}`;
print(chain`one``two`);
const maybe = undefined as ((parts: TemplateStringsArray) => string) | undefined;
print(maybe !== undefined ? maybe`three` : "none");
print([texts.first`x`, `y`].join(", "));
