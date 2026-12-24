import React from "@rbxts/react";
import { THEME } from "../theme";

export interface TextProps {
	text: string;
	size?: keyof typeof THEME.textSize;
	color?: Color3;
	bold?: boolean;
	alignX?: Enum.TextXAlignment;
	position?: UDim2;
	anchor?: Vector2;
	width?: UDim;
	order?: number;
	wrap?: boolean;
	rich?: boolean;
}

export function Text(props: TextProps) {
	const size = THEME.textSize[props.size ?? "body"];
	return (
		<textlabel
			BackgroundTransparency={1}
			FontFace={props.bold ? THEME.fontBold : THEME.font}
			Text={props.text}
			TextColor3={props.color ?? THEME.text}
			TextSize={size}
			TextXAlignment={props.alignX ?? Enum.TextXAlignment.Left}
			TextWrapped={props.wrap ?? false}
			RichText={props.rich ?? false}
			AutomaticSize={props.wrap ? Enum.AutomaticSize.Y : Enum.AutomaticSize.XY}
			Size={new UDim2(props.width ?? new UDim(0, 0), new UDim(0, size + 4))}
			Position={props.position}
			AnchorPoint={props.anchor}
			LayoutOrder={props.order}
		/>
	);
}
