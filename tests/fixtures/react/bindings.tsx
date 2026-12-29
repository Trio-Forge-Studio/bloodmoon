import React, { useBinding, joinBindings } from "@rbxts/react";

export function Slide() {
	const [x, setX] = useBinding(0);
	const [y] = useBinding(1);
	const both = joinBindings({ x, y });
	const size = joinBindings([x, y] as const);
	return <frame Position={x.map(v => UDim2.fromScale(v, 0))} Size={both.map(({ x: w, y: h }) => UDim2.fromScale(w, h))} Event={{ InputChanged: (_, i) => setX(i.Position.X) }} Change={{ AbsoluteSize: rbx => print(rbx.AbsoluteSize) }} />;
}
