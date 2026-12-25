// A callback may use what the call it is given to gives, where nothing needs to know what it returns.
type Data = Readonly<{ value: number; foo: (arg: any) => void; bar: (arg: any) => void }>;
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];
declare function useRef<T>(value: T): { current: T };
declare function useMemo<T>(make: () => T, deps: unknown[]): T;
declare function useCallback<F extends (...args: any[]) => any>(run: F, deps: unknown[]): F;
declare function later(run: () => void): { stop(): number };
interface Options {
	onError?: (id: number) => void;
	onAny?: () => any;
}
declare class Sound {
	constructor(options: Options);
	once(name: "unlock", run: () => void): this;
	id: number;
}

export function states() {
	const [state, setState] = useState<Data>(() => ({ value: 1, foo: (arg) => setState(arg), bar: (arg) => setState(arg) }));
	const [direct, setDirect] = useState<Data>({ value: 1, foo: (arg) => setDirect(arg), bar: () => setDirect(direct) });
	const [run, setRun] = useState<() => void>(() => () => setRun(run));
	const pair = useState<Data>(() => {
		return { value: 1, foo: (arg) => pair[1](arg), bar: () => {} };
	});
	return [state, setState, direct, run, pair];
}

export function refs() {
	const ref = useRef<() => void>(() => ref.current());
	const held = useRef<{ run: () => void }>({ run: () => held.current.run() });
	const again = useCallback<() => void>(() => again(), []);
	const memo = useMemo<Data>(() => ({ value: 1, foo: () => memo.bar(1), bar: () => memo.foo(1) }), []);
	return [ref, held, again, memo];
}

export function sounds() {
	const sound = new Sound({ onError: () => void sound.once("unlock", () => {}) });
	const plain = new Sound({ onError: () => sound.once("unlock", () => {}), onAny: () => plain.id });
	const helped = new Sound({ onError: () => help() });
	function help() {
		return helped.id;
	}
	return [sound, plain, helped];
}

export function calls(signal: RBXScriptSignal<(n: number) => void>) {
	const connection = signal.Connect(() => connection.Disconnect());
	const timer = later(() => timer.stop());
	const object = { inner: later(() => object.inner.stop()) };
	const [first, second] = [later(() => second()), () => 1];
	return [connection, timer, object, first];
}
