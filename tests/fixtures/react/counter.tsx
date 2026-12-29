import React, { PropsWithChildren } from "@rbxts/react";

interface State { count: number }
interface Props extends PropsWithChildren { start?: number; onDone: (n: number) => void }
@React.ReactComponent
export class Counter extends React.Component<Props, State> {
	static defaultProps = { start: 3 };
	state: State = { count: this.props.start ?? 0 };
	private conn?: RBXScriptConnection;
	componentDidMount() { this.conn = game.GetService("RunService").Heartbeat.Connect(() => this.setState(s => ({ count: s.count + 1 }))); }
	componentDidUpdate(prev: Props, before: State) { if (before.count !== this.state.count) this.props.onDone(this.state.count); }
	componentWillUnmount() { this.conn?.Disconnect(); }
	shouldComponentUpdate(after: Props, state: State) { return after.start !== this.props.start || state.count !== this.state.count; }
	render() { return <textbutton Text={`${this.state.count}`} Event={{ Activated: () => this.setState({ count: 0 }) }}>{this.props.children}</textbutton>; }
}
export const a = <Counter onDone={print}><uicorner /></Counter>;
export const b = <Counter key="b" start={2} onDone={n => print(n + 1)} />;
