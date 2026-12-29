// Variables whose type follows what is assigned to them, assigned inside of expressions.
const v = [1];
for (let i; (i = v.size()) < 3; i++) v.push(i);
let n;
print((n = 1) < 2, n);
let s;
while ((s = v.pop()) !== undefined) print(s);
let list = [];
print((list = [1, 2]).size(), list);
let x, y;
x = y = "both";
print(x, y);
let once;
print((once = "a") + (once = "b"));
function first() {
	let found;
	return (found = v[0]) ?? found;
}
print(first());
export {};
