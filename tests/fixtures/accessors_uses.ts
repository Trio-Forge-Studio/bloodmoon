// Every way of reading and writing a getter and a setter, which stock refuses. Each getter and setter tells when
// it runs, so that one that runs too often shows.
class Count {
	private held = 0;
	private text = "a";
	private flag?: number;
	get n() {
		print("get n", this.held);
		return this.held;
	}
	set n(next: number) {
		print("set n", next);
		this.held = math.min(next, 10);
	}
	get t() {
		print("get t");
		return this.text;
	}
	set t(next: string) {
		print("set t", next);
		this.text = next;
	}
	get maybe() {
		print("get maybe");
		return this.flag;
	}
	set maybe(next: number | undefined) {
		print("set maybe", next);
		this.flag = next;
	}
}
const c = new Count();

c.n = 3;
const assigned = (c.n = 20);
print("assigned", assigned);
c.n += 1;
const added = (c.n += 100);
print("added", added);
c.n -= 4;
c.n++;
const after = c.n++;
const before = ++c.n;
print("steps", after, before);
c.n--;
print("down", c.n-- - 1, --c.n);

c.t += "b";
c.t += 1;
const joined = (c.t += "c");
print("joined", joined);

c.maybe ??= 1;
c.maybe ??= 2;
const first = (c.maybe ??= 3);
c.maybe ||= 4;
c.maybe &&= 5;
print("maybe", first, c.maybe);

const { n, t } = c;
print("taken", n, t);
const [x, y] = [c.n, c.t];
print(x, y);
[c.n, c.t] = [7, "z"];

const chained = (c.n = c.n = 9);
print(chained);

// What is read on the way to a call is read once, and in its turn.
const show = (a: unknown, b: unknown, d: unknown) => print(a, b, d);
let steps = 0;
show(c.n, ++steps, c.t);
print([c.n, ++steps].size());

// What the class has is not copied, and not asked.
const copy = { ...c };
print(copy);
const { held: _held, ...rest } = c as unknown as { held: number; text: string };
print(rest);
const names: string[] = [];
for (const [name] of pairs(c as object)) names.push(name as string);
names.sort();
print(names.join(" "));
print("n" in c, "maybe" in c, "other" in c, "n" in { n: 1 });
c.maybe = undefined;
print("maybe" in c);

// An element is asked too.
const which = math.random() > 2 ? "maybe" : "n";
c[which] = 4;
print(c[which], c["t"]);
const chosen = (c[which] = 25);
print(chosen, c[which]++, ++c[which], which in c);
