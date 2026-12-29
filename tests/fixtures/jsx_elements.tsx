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
declare const Made: new (props: Props) => { props: Props };
declare const props: Props;
declare const other: { text: string };
declare const maybe: { size: number } | undefined;
declare let count: number;
declare const flag: boolean;
declare const nodes: Array<Node>;

export const plain = <Bare />;
export const empty = <Bare></Bare>;
export const attributes = <Frame size={1 + 2} text="it's \n plain" on />;
export const quoted = <Frame text='say "hi"' />;
export const lines = <Frame text="one
two" />;
export const element = <Frame child=<Bare /> />;
export const member = <ui.Label text={`a${count}`} />;
export const deeper = <ui.deep.Box on={false}></ui.deep.Box>;
export const host = <_Host size={1} />;
export const literal = <Need id={1} kind="a" />;
export const hyphen = <Frame data-id="x" a-b:c={1} />;
export const typed = <Frame click={x => print(x + 1)} />;

export const words = <Bare>text</Bare>;
export const trimmed = (
	<Frame>
		one
		two   three
		{count}
		{/* nothing */}
		{}
		<Bare /> tail
	</Frame>
);
export const spaces = <Frame> {flag} </Frame>;
export const entities = <Frame>&lt;a&gt; &amp; &quot;b&quot; &nope; &#65;&#x42; back\slash "both' kinds"</Frame>;
export const apostrophe = <Frame>don't `stop` ( [</Frame>;
export const spreadChild = <Frame>{count}{...nodes}</Frame>;
export const fragment = (
	<>
		<Bare />
		{flag ? <Bare /> : undefined}
	</>
);
export const noChildren = <></>;

export const spreadOnly = <Frame {...props} />;
export const spreadFirst = <Frame {...props} size={1} />;
export const spreadLast = <Frame size={1} {...props} />;
export const spreadTwice = <Frame {...props} {...other} on />;
export const spreadMaybe = <Frame {...maybe} text="a" />;
export const spreadLiteral = <Frame on {...{ text: "a" }} />;

export const before = <Frame size={count++} text="a" />;
export const between = <Frame text="a" size={count++} on={flag} />;
export const children = (
	<Frame text={`${count}`}>
		{count}
		{flag}
		{count++}
		{count}
	</Frame>
);
export const nested = (
	<Frame>
		<Frame size={count++}>
			<Frame size={count++} />
		</Frame>
		{nodes.map((n, i) => (
			<Frame child={n} size={i} />
		))}
	</Frame>
);

function List(props: { items: Array<string>; pick?: (item: string) => void }) {
	return (
		<Frame>
			{props.items.map(item => (
				<Frame text={item} click={() => props.pick?.(item)} />
			))}
		</Frame>
	);
}
function Wrap<T>(props: { value: T; show: (value: T) => string }) {
	return <Frame text={props.show(props.value)} />;
}
export const list = <List items={["a", "b"]} pick={item => print(item.size())} />;
export const wrapped = <Wrap value={1} show={v => `${v + 1}`} />;
export const explicit = <Wrap<number> value={1} show={v => `${v}`} />;
export const generic = <T,>(value: T) => <Wrap value={value} show={() => "x"} />;
<Bare />;
export const made = <Made {...props} size={count++} />;
