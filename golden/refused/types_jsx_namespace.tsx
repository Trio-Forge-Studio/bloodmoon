declare namespace React {
	interface Element {
		readonly key: string;
	}
	interface Component<P> {
		readonly props: P & { children?: Element };
		render: () => Element;
	}
	interface FrameProps {
		key?: string | number;
		size?: number;
		text?: string;
		event?: { click?: (at: number) => void };
		children?: Element | string | number | boolean | undefined | Array<Element | string | number | boolean | undefined>;
	}
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): Element;
	const Fragment: (props: { children?: unknown }) => Element;
	namespace JSX {
		interface Element extends React.Element {}
		interface ElementClass {
			render: () => React.Element;
		}
		interface ElementAttributesProperty {
			props: {};
		}
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicAttributes {
			key?: string | number;
		}
		interface IntrinsicClassAttributes<T> {
			ref?: (instance: T) => void;
		}
		interface IntrinsicElements {
			frame: FrameProps;
			textlabel: FrameProps & { bold?: boolean };
		}
	}
}
interface ButtonProps {
	label: string;
	press?: (times: number) => void;
}
declare function Button(props: ButtonProps): React.Element;
declare function Maybe(props: { on: boolean }): React.Element | null;
declare function Panel(props: { title: string; children?: React.Element | Array<React.Element> }): React.Element;
declare function Render(props: { children: (at: number) => React.Element }): React.Element;
declare const Counter: new (props: { from: number }) => React.Component<{ from: number }>;
declare const Either: (new (props: { id: number }) => React.Component<{ id: number }>) | ((props: { id: number }) => React.Element);
declare function Rows(props: { children: Array<number | Array<number>> }): React.Element;
declare const rows: Array<number>;
declare const items: Array<string>;
declare const flag: boolean;
declare let count: number;

declare const Bad: (props: object) => number;
declare const Loose: (props: object) => any;
declare const Plain: new (props: object) => { render: () => number; props: object };
declare const Propless: new (props: { a: number }) => { render: () => React.Element };
declare const Mixed: ((props: { id: number }) => React.Element) | ((props: { name: string }) => React.Element);
declare const Tag: "frame";
declare const Wrong: "nope";
declare const Any: string;
declare const element: React.Element;
declare const text: string;
declare function One(props: { children: string }): React.Element;
declare function Two(props: { children: [React.Element, React.Element] }): React.Element;
declare function List<T>(props: { items: Array<T>; children: (item: T) => React.Element }): React.Element;
// ---
print(<frame size="a" />);
print(<frame nope={1} />);
print(<frame data-x={1} />);
print(<frame>{1}</frame>);
print(<frame>{{}}</frame>); // wording: the lines under the message
print(<frame children="a">b</frame>);
print(<frame children="a" />);
print(<nope />);
print(<textlabel bold={1} />);
print(<Button />);
print(<Button label="a" />);
print(<Button label="a" key={1} />);
print(<Button label="a" key={{}} />);
print(<Button label="a" ref={1} />);
print(<Button label="a">text</Button>);
print(<Button label="a"> </Button>);
print(<Button label="a" press={(x: string) => {}} />); // wording: the lines under the message
print(<Maybe on />);
print(<Panel title="a">text</Panel>);
print(<Panel title="a">{element}</Panel>);
print(<Panel title="a">{element}{element}</Panel>);
print(<Panel title="a">{element}{1}</Panel>);
print(<Counter from={1} />);
print(<Counter from="a" />);
print(<Counter />);
print(<Counter from={1} ref={it => print(it.nope)} />); // differs: the message or its place
print(<Counter from={1} ref={1} />);
print(<Counter from={1}>{element}</Counter>);
print(<Counter from={1}>text</Counter>);
print(<Either id={1} />);
print(<Either id="a" />);
print(<Either />);
print(<Mixed id={1} name="a" />);
print(<Mixed id={1} />);
print(<Bad />);
print(<Loose />);
print(<Plain />); // wording: the message
print(<Propless />);
print(<Propless a={1} />);
print(<Tag size={1} />);
print(<Tag size="a" />);
print(<Tag nope={1} />);
print(<Wrong />);
print(<Any whatever={1} />);
print(<One>text</One>);
print(<One>{text}</One>);
print(<One>{1}</One>);
print(<One>a{text}</One>);
print(<One />);
print(<Two><frame /><frame /></Two>);
print(<Two><frame /></Two>);
print(<List items={[1, 2]}>{x => <frame size={x} />}</List>);
print(<List items={["a"]}>{x => <frame size={x} />}</List>);
print(<List items={[1]} />);
print(<><frame size="a" /></>);
print((<frame />).key);
print((<frame />).nope); // differs: the message or its place
count = <frame />; // differs: the message or its place
const made: React.JSX.Element = <frame />;
print(<nope></nope>);
print(<nope size={1}>text</nope>);
print(<Wrong></Wrong>);
print(<Button label="a" key={[]} />);
print(<Button {...{ label: 1 }} />); // wording: the lines under the message
print(<Button {...{ press: () => {} }} />);
print(<Button more={1} />);
print(<Panel title="a">{1}</Panel>);
print(<Panel title={1}>{element}{"a"}{2}</Panel>);
print(<Panel title="a"><Bad /></Panel>);
print(<Two>{1}{element}</Two>);
print(<Two>{element}</Two>);
print(<One><frame /></One>);
print(<One>a{1}</One>);
print(<One children="a">b</One>);
print(<One⏎	children="a"⏎>b</One>);
print(<Counter from={1}><frame size="a"></frame></Counter>);
print(<Counter {...{ from: "a" }} />); // wording: the lines under the message
print(<Mixed id="a" name={1} />);
print(<frame event={{ click: 1 }} />);
print(<frame event={{ click: at => at.nope }} />); // differs: the message or its place
print(<frame event={{ press: 1 }} />);
print(<frame>{...items}{...rows}</frame>);
print(<frame>{...count}</frame>);
print(<Render>{at => at}</Render>);
print(<Render>{at => { return 1; }}</Render>); // wording: the lines under the message
print(<Render>{element}</Render>); // wording: the lines under the message
