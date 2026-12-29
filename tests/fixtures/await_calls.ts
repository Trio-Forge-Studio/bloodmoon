// `await(...)` at the top of a module, where TypeScript reads a call before it knows better.
async function later(value: number) {
	return value + 1;
}

const after = await(later(1));
print(after);
export { after };
