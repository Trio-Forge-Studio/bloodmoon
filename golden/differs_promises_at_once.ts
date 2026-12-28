// What waits for a promise that has its value runs at once in Luau, and after the running code in JavaScript.
Promise.resolve("then").then(text => print(text));
print("after then");

async function waits() {
	print("before await");
	const text = await Promise.resolve("await");
	print(text);
}
waits();
print("after await");
export {};
