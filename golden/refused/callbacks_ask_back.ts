// A callback may use what the call it is given to gives, unless that call has to know what the callback returns.
// ---
declare class Horn { constructor(options: { onplayerror?: () => void }); once(name: "unlock", then: () => void): this; n: number }⏎export const i = new Horn({ onplayerror: () => void i.once("unlock", () => {}) });
declare class Horn { constructor(options: { onplayerror?: () => void }); once(name: "unlock", then: () => void): this; n: number }⏎export const i = new Horn({ onplayerror: () => i.once("unlock", () => {}) });
declare class Horn { constructor(options: { onplayerror?: () => void }); once(name: "unlock", then: () => void): this; n: number }⏎export const i = new Horn({ onplayerror: () => { i.once("unlock", () => {}); } });
declare class Horn { constructor(options: { onplayerror?: () => void }); once(name: "unlock", then: () => void): this; n: number }⏎export const i = new Horn({ onplayerror: () => { return i.once("unlock", () => {}); } });
declare class Horn { constructor(options: { any?: () => any }); n: number }⏎export const i = new Horn({ any: () => i.n });
declare class Horn { constructor(options: { num?: () => number }); n: number }⏎export const i = new Horn({ num: () => i.n });
declare class Horn { constructor(options: { unk?: () => unknown }); n: number }⏎export const i = new Horn({ unk: () => i.n });
declare class Horn { constructor(options: { opt?: (x: number) => void  }); n: number }⏎export const i = new Horn({ opt: (x) => i.n });
declare class Horn { constructor(options: { onplayerror?: () => void }); n: number }⏎export const i = new Horn({ onplayerror: function () { return i.n; } });
declare class Horn { constructor(options: { onplayerror?: () => void }); n: number }⏎export const i = new Horn({ onplayerror() { return i.n; } });
declare class Horn { constructor(options: { onplayerror?: () => void }); n: number }⏎export const i = new Horn({ onplayerror: () => help() }); function help() { return i.n; }
declare class Horn { constructor(options: { opt?: (x: number) => void  }); n: number }⏎export const i = new Horn({ opt: (x) => void i.n });
declare class Horn { constructor(options: { num?: () => number }); n: number }⏎export const i = new Horn({ num: () => (void i.n, 1) });
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const [state, setState] = useState<Data>(() => ({ value: 1, foo: (arg) => setState(arg) })); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const [state, setState] = useState<Data>({ value: 1, foo: (arg) => setState(arg) }); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const [state, setState] = useState<Data>(() => ({ value: 1, foo: () => setState(state) })); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Num = Readonly<{ value: number; foo: (arg: any) => number }>;⏎function C() { const [state, setState] = useState<Num>(() => ({ value: 1, foo: (arg) => { setState(arg); return 1; } })); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Num = Readonly<{ value: number; foo: (arg: any) => number }>;⏎function C() { const [state, setState] = useState<Num>(() => ({ value: 1, foo: (arg) => state.value })); return [state, setState]; } export {}; // differs: the second name of the pattern is said to depend on itself too
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎function C() { const [state, setState] = useState(() => ({ value: 1, foo: (arg: number) => setState(undefined!) })); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const pair = useState<Data>(() => ({ value: 1, foo: (arg) => pair[1](arg) })); return pair; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const [state, setState] = useState<Data>(() => { return { value: 1, foo: (arg) => setState(arg) }; }); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const [state, setState] = useState<Data>(() => ({ value: 1, foo(arg) { return setState(arg); } })); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎function C() { const [state, setState] = useState<() => void>(() => () => setState(state)); return [state, setState]; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const [state, setState] = useState<Data | undefined>(() => ({ value: 1, foo: (arg) => setState(arg) })); return [state, setState]; } export {};
declare function useRef<T>(value: T): { current: T };⏎function C() { const ref = useRef<() => void>(() => ref.current()); return ref; } export {};
declare function useRef<T>(value: T): { current: T };⏎function C() { const ref = useRef<() => unknown>(() => ref.current); return ref; } export {};
declare function useRef<T>(value: T): { current: T };⏎function C() { const ref = useRef<{ f: () => void }>({ f: () => ref.current.f() }); return ref; } export {};
declare function useRef<T>(value: T): { current: T };⏎function C() { const ref = useRef(() => ref.current()); return ref; } export {};
declare function useState<S>(initialState: S | (() => S)): [S, (s: S) => void];⏎declare function useEffect(run: () => void | (() => void), deps?: unknown[]): void;⏎function C() { const [s, set] = useState<number>(0); useEffect(() => set(s), [s]); useEffect(() => () => set(1)); return s; } export {};
declare function useCallback<F extends (...args: any[]) => any>(f: F, deps: unknown[]): F;⏎function C() { const cb = useCallback(() => cb(), []); return cb; } export {}; // differs: the variable is said to depend on itself too
declare function useCallback<F extends (...args: any[]) => any>(f: F, deps: unknown[]): F;⏎function C() { const cb = useCallback((n: number): void => cb(n), []); return cb; } export {};
declare function useCallback<F extends (...args: any[]) => any>(f: F, deps: unknown[]): F;⏎function C() { const cb = useCallback<() => void>(() => cb(), []); return cb; } export {};
declare function useMemo<T>(f: () => T, deps: unknown[]): T;⏎type Data = Readonly<{ value: number; foo: (arg: any) => void }>;⏎function C() { const m = useMemo<Data>(() => ({ value: 1, foo: () => m.foo(1) }), []); return m; } export {};
declare const signal: RBXScriptSignal<(n: number) => void>;⏎export const c = signal.Connect(() => c.Disconnect());
declare const signal: RBXScriptSignal<(n: number) => void>;⏎export const c = signal.Connect((n) => c.Disconnect());
declare const signal: RBXScriptSignal<(n: number) => void>;⏎export const c = signal.Connect(() => { return c.Disconnect(); });
declare const signal: RBXScriptSignal<(n: number) => void>;⏎export const c: RBXScriptConnection = signal.Connect(() => c.Disconnect());
declare const signal: RBXScriptSignal<(n: number) => void>;⏎export const c = signal.Connect((n) => c.Connected ? 1 : n);
declare const signal: RBXScriptSignal<(n: number) => void>;⏎export const c = signal.Connect(() => stop()); const stop = () => c.Disconnect();
declare const signal: RBXScriptSignal<(n: number) => void>;⏎let c = signal.Connect(() => c.Disconnect()); export {};
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(() => c.stop());
declare function plainNum(f: () => number): { stop(): number };⏎export const c = plainNum(() => c.stop());
declare function plainAny(f: () => any): { stop(): number };⏎export const c = plainAny(() => c.stop());
declare function gen<T>(f: () => T): { stop(): number; value: T };⏎export const c = gen(() => c.stop());
declare function genArg<T>(t: T, f: (t: T) => void): { stop(): number; value: T };⏎export const c = genArg(1, (t) => c.stop()); // missed: a call that learns from its other arguments asks what the callback returns
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(() => void c.stop());
declare function gen<T>(f: () => T): { stop(): number; value: T };⏎export const c = gen(() => void c.stop());
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(() => plain(() => c.stop()));
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(() => [c.stop()]);
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(() => c.stop() as unknown);
declare function plain(f: () => void): { stop(): number };⏎export const o = { a: plain(() => o.a.stop()) };
declare function plain(f: () => void): { stop(): number };⏎const { stop } = plain(() => stop()); export {};
declare function plain(f: () => void): { stop(): number };⏎const [c, d] = [plain(() => d()), () => 1]; export {};
declare function plain(f: () => void): { stop(): number };⏎function f() { return plain(() => f().stop()); } export {};
declare function plain(f: () => void): { stop(): number };⏎function f() { const x = plain(() => f()); return x; } export {};
declare function plain(f: () => void): { stop(): number };⏎class K { c = plain(() => this.c.stop()); } export {};
declare function plain(f: () => void): { stop(): number };⏎class K { m() { return plain(() => this.m()); } } export {};
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(async () => c.stop());
export const f: () => void = () => g(); const g = () => f();
export const c = [1].map(() => c.size());
export const t = task.delay(1, () => task.cancel(t));
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(() => typeOf(c));
declare function plain(f: () => void): { stop(): number };⏎export const c = plain(() => { if (c.stop() > 1) return c; return undefined; });
