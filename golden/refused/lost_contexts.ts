// Functions that are asked to be what a missing type gives.
type ConnectionLike = { Disconnect(): void } | (() => void);
type EventLike<T extends Callback = Callback> = { Connect(callback: T): ConnectionLike } | { connect(callback: T): ConnectionLike };
declare function listen<T extends EventLike>(event?: T, listener?: T extends EventLike<infer U> ? U : never, once?: boolean): void;
declare function need<T extends EventLike>(event: T, listener: T extends EventLike<infer U> ? U : never): void;
declare function plain<T>(event: T, listener: (x: T) => void): void;
declare const some: any;
declare const real: { x: 1; e: RBXScriptSignal<(a: string) => void>; n: any; of: { [k: string]: any } };
// ---
listen(some, x => print(x));
listen(real.nope, x => print(x));
listen(nowhere, x => print(x));
need(nowhere.a.b, x => print(x)); // differs: as TypeScript 7.1 judges it
need(real.n, x => print(x));
need(real.n.a, (x, y) => print(x, y));
need(real.of.a, x => print(x));
need(real.e, x => { const e: never = x; });
plain(nowhere, x => print(x));
plain(real.nope, x => print(x));
const lost = real.client.on(1); listen(lost.a, x => print(x));
need(nowhere, function (x) { print(x); }); // differs: as TypeScript 7.1 judges it
need(nowhere, (x: string) => print(x));
