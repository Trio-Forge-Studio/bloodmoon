// What is declared below the function that uses it is hidden by a variable of its name, which stays empty.
function below() {
	return later(1);
}
declare function later(n: number): number;
declare function before(n: number): number;
function above() {
	return before(1);
}
print(above());
print(pcall(below)[0]);
export {};
