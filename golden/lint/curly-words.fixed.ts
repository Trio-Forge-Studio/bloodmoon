// rules: curly
declare const all: Record<string, number>;
for (const key in all) {print(key);}
for (const key in all) {if (key === "a") { print(key); } else {print(all[key]);}}
for (const one of [1]) {print(one);}
outer: for (const one of [1, 2]) {
	if (one === 1) {continue outer;}
	if (one === 2) {break outer}
	for (const other of [3]) {break outer;}
}
