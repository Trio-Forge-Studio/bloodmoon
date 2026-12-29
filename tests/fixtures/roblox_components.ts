// Components bound to tagged instances, with attributes checked by guards.
const CollectionService = game.GetService("CollectionService");
type Guard<T> = (v: unknown) => v is T;
type Guarded<G> = { [K in keyof G]: G[K] extends Guard<infer T> ? T : never };
const num: Guard<number> = (v): v is number => typeIs(v, "number");
const str: Guard<string> = (v): v is string => typeIs(v, "string");
const optional = <T>(g: Guard<T>): Guard<T | undefined> => (v): v is T | undefined => v === undefined || g(v);
abstract class Component<I extends Instance, A extends Record<string, Guard<unknown>> = {}> {
	protected readonly links = new Array<RBXScriptConnection | (() => void)>();
	attributes!: Readonly<Guarded<A>>;
	constructor(readonly instance: I) {}
	start?(): void;
	read(guards: A) {
		const out = new Map<string, unknown>();
		for (const [name, guard] of pairs(guards as Record<string, Guard<unknown>>)) {
			const value = this.instance.GetAttribute(name);
			assert(guard(value), `${this.instance.GetFullName()}: bad ${name}`);
			out.set(name, value);
			this.links.push(this.instance.GetAttributeChangedSignal(name).Connect(() => out.set(name, this.instance.GetAttribute(name))));
		}
		this.attributes = out as never;
		return this;
	}
	stop() { for (const l of this.links) { if (typeIs(l, "function")) l(); else l.Disconnect(); } this.links.clear(); }
}
type Ctor<C extends Component<Instance, never>> = new (instance: never) => C;
const DOOR = { speed: num, label: optional(str) };
class Door extends Component<Model & { Hinge: BasePart }, typeof DOOR> {
	private open = false;
	start() {
		const prompt = new Instance("ProximityPrompt", this.instance.Hinge);
		prompt.ActionText = this.attributes.label ?? "Open";
		this.links.push(prompt.Triggered.Connect((who) => this.toggle(who)), () => prompt.Destroy());
	}
	toggle(who: Player) {
		this.open = !this.open;
		const turn = CFrame.fromEulerAnglesYXZ(0, math.rad(this.open ? 90 : -90) * this.attributes.speed, 0);
		this.instance.PivotTo(this.instance.GetPivot().mul(turn));
		print(`${who.DisplayName} ${this.open ? "opened" : "closed"} ${this.instance.Name}`);
	}
}
function bind<I extends Instance, G extends Record<string, Guard<unknown>>>(tag: string, make: (i: I) => Component<I, G>, guards: G, is: (i: Instance) => i is I) {
	const live = new Map<Instance, Component<I, G>>();
	const add = (i: Instance) => { if (!is(i)) return; const c = make(i).read(guards); live.set(i, c); c.start?.(); };
	CollectionService.GetTagged(tag).forEach(add);
	CollectionService.GetInstanceAddedSignal(tag).Connect(add);
	CollectionService.GetInstanceRemovedSignal(tag).Connect((i) => { live.get(i)?.stop(); live.delete(i); });
	return live;
}
const doors = bind("Door", (i: Model & { Hinge: BasePart }) => new Door(i), DOOR, (i): i is Model & { Hinge: BasePart } => i.IsA("Model") && i.FindFirstChild("Hinge") !== undefined);
print(doors.size());
