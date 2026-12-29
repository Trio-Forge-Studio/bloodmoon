interface Tagged extends Array<number> {
	tag: string;
}
interface Named<T> extends Array<T> {
	name: string;
}
declare const tagged: Tagged;
declare const named: Named<string>;
declare const like: ArrayLike<number>;
let i = 0;
print(tagged[0], named[0], tagged[i], named[i], tagged.size(), named.join(", "));
print(like[0], like[i], like.size());
for (const x of tagged) print(x);
for (const x of named) print(x);
print([...tagged], [...named, "a"], ...tagged);
const [a, b] = tagged;
print(a, b);
tagged.push(1);
named[2] = "x";
