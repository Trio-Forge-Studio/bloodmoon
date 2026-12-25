declare namespace React {
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): object;
	const Fragment: string;
	namespace JSX { interface IntrinsicElements { p: { x?: unknown; y?: unknown; children?: unknown }; b: { x?: unknown; children?: unknown }; "a-b": { x?: unknown } } }
}
declare const A: (props: { x?: unknown; y?: unknown; children?: unknown }) => object;
declare const n: { B: (props: { x?: unknown; children?: unknown }) => object };
// ---
print(<p>);
print(<p);
print(<p x);
print(<p x=);
print(<p x=1 />);
print(<p x=y />);
print(<p x={} />);
print(<p x={1 />);
print(<p x={1, 2} />);
print(<p x="a />);
print(<p x=<b /> />);
print(<p 1 />);
print(<p x, y />);
print(<p x; />);
print(<p {x} />);
print(<p {...} />);
print(<p / >);
print(<p /);
print(<p></b>);
print(<p></p);
print(<p></p >);
print(<p></>);
print(<p><b></p>);
print(<p><b></b>);
print(<p><b></p></b>);
print(<><b></>);
print(<>a);
print(<>a</p>);
print(<p>a > b</p>);
print(<p>a } b</p>);
print(<p>{1</p>);
print(<p>{1 2}</p>);
print(<p>{1, 2}</p>);
print(<p>{...}</p>); // differs: the message or its place
print(<p /><b />);
print(<p /><b /><p />);
const a = <p /> <b />;
print(<A.B.></A.B.>);
print(<n.></n.>);
print(<n.B-c></n.B-c>);
print(<n.B></n.C>); // differs: the message or its place
print(<1></1>);
print(<A:b />);
print(<a:b.c />);
print(<p x:y />);
print(<p x: />);
print(<A<number> />);
print(<A<> />);
print(<A x x />);
print(<p x={1} y={2} x={3} />);
const f = <T>(x: T) => x;
const g = <T,>(x: T) => x;
const h = <number>1;
print(<p>⏎	<b>⏎</p>);⏎let b = 1;
print(<p x=⏎/>);⏎let c = ;
print(<this />);
print(<p>{/* nothing */}</p>, );
print(</p>);
print(<p x='a⏎b' z />);
print(<n.a 32data={32} />);
print(<n.a 32 b />, <n.a "x" c />);
const left = <n>⏎<<<<<<< HEAD
const left = <n>text {1}⏎<<<<<<< HEAD⏎const more = 1;⏎=======⏎const other = 1;⏎>>>>>>> there
const left = <n><n />⏎<<<<<<< HEAD⏎const more = 1;
const left = <><n>⏎<<<<<<< HEAD⏎const more = 1;
