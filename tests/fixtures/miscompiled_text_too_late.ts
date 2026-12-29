// An object with a `toString` of its own in a text, before something that changes it.
class Score {
	n = 1;
	toString() {
		return `${this.n}`;
	}
}
const score = new Score();
print(`${score}:${score.n++}`);
export {};
