// Names that are numbers go through an index signature by number, however they are written.
interface Scores {
	[at: number]: string;
}
const scores: Scores = { 1: "one", "2": "two", Infinity: "last", "-Infinity": "first", NaN: "none", "1e-7": "small", [-3]: "minus" };
print(scores[1], scores["2"], scores.Infinity, scores["-Infinity"], scores.NaN, scores["1e-7"], scores[-3]);
scores.Infinity = "end";
scores["1e+21"] = "big";
print(scores.Infinity, scores["1e+21"]);
const { Infinity: last, NaN: none = "nothing" } = scores;
print(last, none);
enum Limit {
	Infinity,
	NaN = 5,
	"-Infinity" = 7,
}
print(Limit.Infinity, Limit.NaN, Limit["-Infinity"]);
const zero: 0 = -0;
const either = (flag: boolean): 0 | 1 => (flag ? 1 : -0);
print(zero === 0, either(true), either(false) === 0);
export {};
