import React from "@rbxts/react";
import { THEME } from "../theme";

export function Corner(props: { radius?: UDim }) {
	return <uicorner CornerRadius={props.radius ?? THEME.radius} />;
}

export function Padding(props: { all?: number; x?: number; y?: number }) {
	const x = new UDim(0, props.x ?? props.all ?? THEME.padding);
	const y = new UDim(0, props.y ?? props.all ?? THEME.padding);
	return <uipadding PaddingLeft={x} PaddingRight={x} PaddingTop={y} PaddingBottom={y} />;
}

export function Stroke(props: { color?: Color3; thickness?: number; transparency?: number }) {
	return (
		<uistroke
			Color={props.color ?? THEME.border}
			Thickness={props.thickness ?? 1}
			Transparency={props.transparency ?? 0}
			ApplyStrokeMode={Enum.ApplyStrokeMode.Border}
		/>
	);
}
