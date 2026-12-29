// What a conditional type makes of a type argument decides whether two signals fit, not the
// arguments themselves: a signal of one value is a signal of a list with that value.

type Listener = (...args: any[]) => any;
type Told = Listener | defined[] | defined;
type ListenerOf<T extends Told> = T extends Listener ? T : T extends defined[] ? (...args: T) => void : (arg: T) => void;
type ArgsOf<T extends Listener> = T extends (...args: infer A) => any ? A : never;

interface Signal<T extends Told = () => void> {
	readonly connect: (listener: ListenerOf<T>) => void;
	readonly fire: (...args: ArgsOf<ListenerOf<T>>) => void;
}

function signal<T extends Told>(): Signal<T> {
	const listeners = new Array<Listener>();
	return {
		connect: (listener) => {
			listeners.push(listener as Listener);
		},
		fire: (...args) => {
			for (const listener of listeners) listener(...(args as unknown[]));
		},
	};
}

interface Focus {
	changed: Signal<[boolean]>;
	left: Signal<() => void>;
}

const focus: Focus = { changed: signal<boolean>(), left: signal<[]>() };

export function run() {
	focus.changed.connect((is) => print("changed", !is));
	focus.left.connect(() => print("left"));
	focus.changed.fire(true);
	focus.left.fire();
}
