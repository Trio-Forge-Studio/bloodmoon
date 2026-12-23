import React from "@rbxts/react";
import { THEME } from "../theme";
import { Corner, Padding, Stroke } from "./corner";
import { Text } from "./text";

export interface PanelProps extends React.PropsWithChildren {
	title?: string;
	size: UDim2;
	position?: UDim2;
	anchor?: Vector2;
	raised?: boolean;
	layout?: "vertical" | "horizontal" | "grid";
	gap?: number;
	cellSize?: UDim2;
	onClose?: () => void;
}

export function Panel(props: PanelProps) {
	const gap = new UDim(0, props.gap ?? THEME.padding);
	return (
		<frame
			BackgroundColor3={props.raised ? THEME.surfaceRaised : THEME.surface}
			Size={props.size}
			Position={props.position}
			AnchorPoint={props.anchor}
		>
			<Corner />
			<Stroke />
			<Padding all={THEME.padding * 1.5} />
			{props.title !== undefined && (
				<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 32)}>
					<Text text={props.title} size="title" bold />
					{props.onClose && (
						<textbutton
							Text="X"
							FontFace={THEME.fontBold}
							TextSize={THEME.textSize.body}
							TextColor3={THEME.textMuted}
							BackgroundTransparency={1}
							AnchorPoint={new Vector2(1, 0)}
							Position={UDim2.fromScale(1, 0)}
							Size={UDim2.fromOffset(32, 32)}
							Event={{ Activated: () => props.onClose?.() }}
						/>
					)}
				</frame>
			)}
			<frame
				BackgroundTransparency={1}
				Position={UDim2.fromOffset(0, props.title !== undefined ? 40 : 0)}
				Size={new UDim2(1, 0, 1, props.title !== undefined ? -40 : 0)}
			>
				{props.layout === "grid" ? (
					<uigridlayout CellSize={props.cellSize ?? UDim2.fromOffset(64, 64)} CellPadding={new UDim2(gap, gap)} SortOrder={Enum.SortOrder.LayoutOrder} />
				) : (
					<uilistlayout
						FillDirection={props.layout === "horizontal" ? Enum.FillDirection.Horizontal : Enum.FillDirection.Vertical}
						Padding={gap}
						SortOrder={Enum.SortOrder.LayoutOrder}
					/>
				)}
				{props.children}
			</frame>
		</frame>
	);
}
