// rules: roblox-ts/no-function-expression-name
// fixes differ: the plugin's take the name of a function that uses it, and the last sign before a name
const d = function() { yield 1; };
const factorial = function(n: number): number { return n <= 1 ? 1 : n * again(n - 1); };
const close = function/* a *() {};
const below = function // why() {};
const typed = function(): void { const f: typeof own = own; };
const passed = function() { print(own); };
const inner = function() { return () => own; };
const given = function(a = own) {};
const element = [function() { return { own }; }];
