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
declare function List<T>(props: { items: Array<T>; draw: (item: T) => Node }): Node;
declare function Two(props: Props, context: object): Node;
declare function Three(props: Props, context: object, more: number): Node;
declare function Kids(props: { children?: Node }): Node;
declare function Either(props: { kind: "a"; size: number } | { kind: "b"; text: string }): Node;
declare function Over(props: { size: number }): Node;
declare function Over(props: { text: string }): Node;
declare const Made: new (props: Props, context?: object) => { props: Props };
declare const Held: { new <T>(props: { item: T; draw: (item: T) => void }): object; (props: { size: string }): Node };
declare const whole: { id: number; kind: "a" };
declare const loose: { id?: number };
declare const wrong: { size: string };
declare const text: string;
declare const anything: any;
// ---
print(<Frame size="a" />);
print(<Frame size={1} />);
print(<Frame size />);
print(<Frame on="yes" />);
print(<Frame nope={1} />);
print(<Frame no-pe={1} />);
print(<Frame size={undefined} />);
print(<Need />);
print(<Need id={1} />);
print(<Need id={1} kind="c" />);
print(<Need id={1} kind="b" />);
print(<Need {...whole} />);
print(<Need {...loose} kind="a" />); // wording: the message
print(<Need id={1} {...loose} kind="a" />);
print(<Need id={1} {...whole} />);
print(<Need {...whole} id={1} />);
print(<Frame {...wrong} />); // wording: the message
print(<Frame {...wrong} size={1} />);
print(<Frame {...whole} />);
print(<Frame {...whole} on />);
print(<Frame {...text} />);
print(<Frame {...count} />);
print(<Frame {...maybe} />);
print(<Frame {...anything} />);
print(<Need {...anything} />);
print(<Bare size={1} />);
print(<Bare {...props} />);
print(<Frame size={1} size={2} />);
print(<Frame size={1} on text="b" on />);
print(<count />);
print(<Missing />);
print(<ui.Missing />); // differs: the message or its place
print(<ui />);
print(<ui.deep />);
print(<frame />);
print(<frame size={1}>text</frame>);
print(<frame size={missing} />);
print(<Frame>{missing}</Frame>);
print(<Frame>{...count}</Frame>);
print(<>{...text}</>);
print(<Frame<number> />);
print(<List items={[1, 2]} draw={x => <Frame size={x} />} />);
print(<List items={["a"]} draw={x => <Frame size={x} />} />);
print(<List<string> items={["a"]} draw={x => <Frame text={x} />} />);
print(<List<number> items={["a"]} draw={x => <Bare />} />);
print(<List<number, string> items={[1]} draw={x => <Bare />} />);
print(<List items={[1]} />);
print(<Two size={1} />);
print(<Three size={1} />);
print(<Kids><Bare /></Kids>);
print(<Kids children={<Bare />} />);
print(<Kids children={1} />);
print(<Either kind="a" size={1} />);
print(<Either kind="b" size={1} />);
print(<Either kind="b" text="t" />);
print(<Either kind="c" />);
print(<Over size={1} />);
print(<Over text="a" />);
print(<Over />); // wording: the message
print(<Over size={1} text="a" />); // wording: the message
print(<Frame click={x => print(x.nope)} />); // differs: the message or its place
print(<Frame click={(x: string) => print(x)} />); // wording: the lines under the message
print(<Frame click={() => {}} />);
print(<Frame child=<Bare /> />);
print(<Frame child="a" />);
print(<Frame {...{ size: 1 }} />);
print(<Frame {...{ size: "a" }} />); // wording: the message
print(<Frame {...{ nope: 1 }} />);
print(<Frame size={1} {...{ size: 2 }} />);
count = <Frame />;
print(<Made size={1} />);
print(<Made size="a" />);
print(<Made nope={1} />);
print(<Held item={1} draw={x => print(x + 1)} />);
print(<Held item={["a"]} draw={x => print(x.nope)} />); // differs: the message or its place
print(<Held item={1} />);
print(<Held size="a" />);
print(<Frame click={x => "a"} />);
print(<List items={[1]} draw={x => x} />);
print(<List items={[1]} draw={x => (x, "a")} />);
print(<Frame child={Bare} />);
print(<Frame size={1} {...{ text: "a" }} on={1} />);
print(<Frame size={1} {...{ text: "a" }} no={1} />);
print(<Frame {...{ size: 1, text: 2 }} />); // wording: the lines under the message
print(<Frame {...{ size: 1, more: 2 }} />);
print(<Frame {...count} size={1} />);
print(<Frame<number, string> size={1} />);
print(<List<number> items={["a", 1, "b"]} draw={x => <Bare />} />);
print(<Need id={1} />);
print(<Need />);
print(<Need id="a" kind={2} />);
print(<Need id={undefined} kind="a" />);
print(<Need id={maybe} kind="a" />); // wording: the lines under the message
print(<Frame size={count > 1 ? "a" : 1} />); // wording: the lines under the message
print(<Frame⏎	size="a"⏎	on={2}⏎/>);
