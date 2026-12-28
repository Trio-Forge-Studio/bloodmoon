// `Promise.all` takes values that are no promises, by its types and in JavaScript.
const [every] = pcall(() => Promise.all([Promise.resolve(1), "plain"]));
print(every);
const [promised] = pcall(() => Promise.all([Promise.resolve(1), Promise.resolve("plain")]));
print(promised);
export {};
