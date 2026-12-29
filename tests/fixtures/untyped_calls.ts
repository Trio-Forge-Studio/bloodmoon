// Calls of a `Function`, which takes anything.
const held: { run: Function } = { run: (a: number) => print("ran", a) };
held.run(1, "more");
const run: Function = () => print("again");
run();

export {};
