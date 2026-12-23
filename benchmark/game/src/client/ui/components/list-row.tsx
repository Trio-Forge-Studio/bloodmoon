import React from "@rbxts/react";
import { THEME } from "../theme";
import { Corner, Padding } from "./corner";
import { Text } from "./text";

export interface ListRowProps extends React.PropsWithChildren {
	title: string;
	subtitle?: string;
	/** Shown at the right end: a value, a rank or a few buttons. */
	trailing?: React.Element;
	highlight?: boolean;
	height?: number;
	order?: number;
}

export function ListRow(props: ListRowProps) {
	return (
		<frame
			BackgroundColor3={props.highlight ? THEME.surfaceRaised : THEME.background}
			Size={new UDim2(1, 0, 0, props.height ?? 56)}
			AutomaticSize={Enum.AutomaticSize.Y}
			LayoutOrder={props.order}
		>
			<Corner />
			<Padding all={THEME.padding} />
			<frame BackgroundTransparency={1} Size={new UDim2(1, -160, 0, 0)} AutomaticSize={Enum.AutomaticSize.Y}>
				<uilistlayout Padding={new UDim(0, 4)} SortOrder={Enum.SortOrder.LayoutOrder} />
				<Text text={props.title} bold order={0} />
				{props.subtitle !== undefined && <Text text={props.subtitle} size="small" color={THEME.textMuted} order={1} />}
				{props.children}
			</frame>
			{props.trailing && (
				<frame
					BackgroundTransparency={1}
					AnchorPoint={new Vector2(1, 0.5)}
					Position={UDim2.fromScale(1, 0.5)}
					Size={new UDim2(0, 150, 1, 0)}
				>
					{props.trailing}
				</frame>
			)}
		</frame>
	);
}
