interface Packet<T> {
	send(value: T): void;
	listen(callback: (value: T, player?: Player) => void): () => void;
}

const net = {
	define<T>(options: { value: T }) {
		return (id: number): Packet<T> => {
			const callbacks: Array<(value: T) => void> = [];
			return {
				send(value) {
					print(id, options.value !== undefined);
					callbacks.forEach((callback) => callback(value));
				},
				listen(callback) {
					callbacks.push(callback);
					return () => callbacks.clear();
				},
			};
		};
	},
};

class Box<T> {
	constructor(readonly value: T) {}
}

function pick<K extends string>(key: K): K;
function pick<A, B>(a: A, b: B): [A, B];
function pick(...args: unknown[]) {
	return args;
}

type Defined<T> = ReturnType<ReturnType<typeof net.define<T>>>;
type NumberBox = InstanceType<typeof Box<number>>;

const packets: { move: Defined<{ x: number; name: string }>; ready: Defined<boolean> } = {
	move: net.define({ value: { x: 0, name: "" } })(1),
	ready: net.define<boolean>({ value: false })(2),
};
type Packets = typeof packets;

function route<R extends keyof Packets>(name: R, callback: Parameters<Packets[R]["listen"]>[0]) {
	(packets[name] as { listen(callback_: typeof callback): void }).listen(callback);
}

export function run() {
	route("move", ({ x, name }) => print(x + 1, name.size()));
	route("ready", (ready) => print(ready ? "ready" : "waiting"));
	packets.move.send({ x: 2, name: "abc" });
	packets.ready.send(true);

	const box: NumberBox = new Box(3);
	print(box.value + 1);
	const both: ReturnType<typeof pick<number, string>> = [1, "b"];
	const [first, second] = both;
	print(first + 1, second.upper());
	const swap: typeof pick<string, "k"> = pick;
	print(swap("j", "k")[1]);
}
