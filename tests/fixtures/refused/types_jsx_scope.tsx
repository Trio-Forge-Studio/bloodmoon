/** @jsx Zyzzyva.make */
/** @jsxFrag Quokka.All */
declare namespace JSX {
	interface IntrinsicElements {
		frame: { size?: number };
	}
}
declare function Frame(props: { size?: number }): void;
// ---
print(<frame />);
print(<frame size={1}><frame /></frame>);
print(<Frame />);
print(<Frame⏎	size={1}⏎></Frame>);
print(<></>);
print(<><frame /></>);
print(<nope />);
print(<Nope />);
print(<frame size="a" />);
