// A function with properties in a list, used above the line that gives it them. `map<U>` needs a name for its `U` that is not in the
// type of the list, and that property is not read yet.
class Runner {
	total() { return [step].reduce((sum, s) => sum + s(), 0); }
	orders() { return [step, step].map(s => s.order); }
	late() { const all = [step]; all.push(step); return all.filter(s => s() > 0).mapFiltered(s => s.label(s.order)); }
	first() { return [step].find(s => s.order > 0)?.order; }
}
function step() { return 4; }
step.order = 7;
step.label = (n: number): string | undefined => `step ${n}`;

const arrow = () => [other].map(o => o.word + o(1)).join(", ");
const other = (n: number) => n + 1;
other.word = "other";

function apply<T extends defined, R extends defined>(list: T[], f: (x: T) => R): R[] { return list.map(x => f(x)); }
function nested() { return apply([inner], g => [g].map(h => [h, g].map(i => i.held + h.held + g()))); }
function inner() { return 1; }
inner.held = 2;

const runner = new Runner();
print(runner.total(), runner.orders().join(", "), runner.late().join(", "), runner.first());
print(arrow(), nested()[0][0].join(", "));
export {};
