interface Node {
	readonly kind: string;
}
declare const React: {
	createElement: (tag: unknown, props?: object, ...children: Array<unknown>) => Node;
	Fragment: string;
};
interface Props {
	size?: number;
	text?: string;
	on?: boolean;
	child?: Node;
	click?: (x: number) => void;
}
declare function Frame(props: Props): Node;
declare function Bare(): Node;
declare function Need(props: { id: number; kind: "a" | "b" }): Node;
declare const ui: { Label: (props: Props) => Node; deep: { Box: (props: Props) => Node } };
declare const _Host: (props: Props) => Node;
declare const props: Props;
declare const other: { text: string };
declare const maybe: { size: number } | undefined;
declare let count: number;
declare const flag: boolean;
declare const nodes: Array<Node>;
declare const map: Map<string, number>;
// ---
print(<Frame>{...nodes}</Frame>);
print(<Frame>{...nodes}{count}</Frame>);
print(<Frame>{...nodes} text</Frame>);
print(<Frame>{...nodes}{...nodes}</Frame>);
print(<Frame>{...nodes}{}</Frame>);
print(<Frame>{count}{...nodes}{/* end */}</Frame>);
print(<>{...nodes}{count}</>);
print(<>{count}{...nodes}</>);
print(<Bare {...map} />);
print(<Bare {...nodes} />);
print(<Bare {...new Set<string>()} />);
print(<Frame size={null!} />);
print(<Frame size={count == 1 ? 1 : 2} />);
print(<Frame on={count === 1} />);
print(<ui.Label text="a" />);
print(<Frame click={x => { print(x); }} />);
print(<Frame text= "a\"b" />); // differs: as TypeScript 7.1 judges it
