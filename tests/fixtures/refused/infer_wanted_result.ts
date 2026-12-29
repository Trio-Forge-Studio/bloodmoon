// What the functions in a literal are told, when the call's result is asked to be something.
export {};
interface Made<P> { props: P }
interface Menu { size: number; onPick: (name: string) => void }
type Fn<P> = (props: P) => Made<any> | undefined;
declare function show(made: Made<any> | undefined): void;
declare function showOther(made: Made<{ onPick: (name: number) => void }>): void;
declare function make<P extends {}>(of: Fn<P>, props?: ({ key?: string } & P) | undefined): Made<P>;
declare function alone<P>(props: P): Made<P>;
declare function menu(props: Menu): Made<any>;
// ---
show(make(menu, { size: 1, onPick: (name) => { const n: number = name; } }));
show(make(menu, { size: "1", onPick: (name) => { const n: number = name; } }));
show(make(menu, { size: 1, onPick: (name) => {}, onDrop: (name) => {} }));
showOther(make(menu, { size: 1, onPick: (name) => { const n: boolean = name; } }));
show(alone({ onPick: (name) => {} }));
showOther(alone({ onPick: (name) => { const n: string = name; } }));
