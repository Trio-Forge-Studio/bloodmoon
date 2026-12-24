declare function f(x: number): number;
declare function run<T>(g: (n: number) => T): T;
declare function two(g: (n: number) => number): number;
declare function two(g: (n: string) => string): string;
declare const xs: number[];
declare const b: boolean;
// ---
pcall(() => { const a = [f("a"), [0].map(() => 1)[0]]; return a; });
pcall(() => { const a = [f("a"), [0].map(() => { return 1; })[0]]; return a; });
run(n => { const a = { x: f("b"), y: run(m => { const c = [f("a"), run(o => n + m + o)]; return c; }) }; return a; });
run(n => { const a = [pcall(() => { const c = [f("a"), xs.map(x => x + n)]; return c; }), f("a")]; return a; });
two(n => { const a = [f("a"), two(m => n)]; return n; });
xs.map(x => { const a = xs.map(y => { const c = [f("a"), xs.map(z => x + y + z)]; return c; }); return a; });
