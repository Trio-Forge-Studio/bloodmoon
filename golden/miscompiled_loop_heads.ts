// A function in the head of a loop that reads a variable the head declares after it.
for (let f = () => i, i = 0; i < 2; i++) print(f());
// Declared before it, the variable is found.
for (let i = 0, f = () => i; i < 2; i++) print(f());
export {};
