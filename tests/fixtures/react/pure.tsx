import React from "@rbxts/react";

class Pure extends React.PureComponent<{ text: string }> { render() { return <textlabel Text={this.props.text} />; } }
export const a = [1, 2].map(n => <Pure key={n} text={tostring(n)} />);
