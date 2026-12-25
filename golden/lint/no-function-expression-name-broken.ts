// rules: roblox-ts/no-function-expression-name
// fixes differ: the plugin's take the name of a function that uses it, and the last sign before a name
const d = function*tight() { yield 1; };
const factorial = function again(n: number): number { return n <= 1 ? 1 : n * again(n - 1); };
const close = function/* a */named() {};
const below = function // why
named() {};
const typed = function own(): void { const f: typeof own = own; };
const passed = function own() { print(own); };
const inner = function own() { return () => own; };
const given = function own(a = own) {};
const element = [function own() { return { own }; }];
