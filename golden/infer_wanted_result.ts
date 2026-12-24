// The functions in a literal, given to a call whose result is itself asked to be something.
interface Made<P> {
	props: P;
}
interface Menu {
	size: number;
	onPick: (name: string, speed?: number) => void;
	admin?: { onBan: (id: number) => string };
	subscribe?: (listener: (beat: number) => void) => () => void;
}
type Fn<P> = (props: P) => Made<any> | undefined;
declare const on: boolean;
declare function show(made: Made<any> | boolean | undefined): void;
declare function showEmpty(made: Made<{}>): void;
declare function make<P extends {}>(of: Fn<P>, props?: ({ key?: string } & P) | undefined): Made<P>;
declare function pick<P>(of: Fn<P>, props: P): Made<P>;
declare function pick<P>(of: string, props: P): Made<P>;
declare function list<P>(of: Fn<P>, props: P[]): Made<P>;
declare function menu(props: Menu): Made<any>;

export function shown() {
	show(make(menu, { size: 1, onPick: (name, speed) => print(name.size(), speed) }));
	show(
		make(menu, {
			key: "k",
			size: 2,
			onPick: (name) => print(name.upper()),
			admin: on ? { onBan: (id) => `${id + 1}` } : undefined,
			subscribe: (listener) => {
				listener(1);
				return () => print("off");
			},
		}),
	);
	show(pick(menu, { size: 3, onPick: (name) => print(name.size()) }));
	showEmpty(make(menu, { size: 4, onPick: (name) => print(name.size()) }));
	show(list(menu, [{ size: 5, onPick: (name) => print(name.size()) }]));
}

export const kept: Made<any> = make(menu, { size: 6, onPick: (name) => print(name.size()) });
