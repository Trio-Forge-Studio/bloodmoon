import React from "@rbxts/react";
import { Panel } from "./panel";

export interface ModalProps extends React.PropsWithChildren {
	title: string;
	width?: number;
	height?: number;
	onClose: () => void;
}

/** A panel in the middle of the screen, over a dimmed background that closes it when clicked. */
export function Modal(props: ModalProps) {
	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)} ZIndex={10}>
			<textbutton
				Text=""
				AutoButtonColor={false}
				BackgroundColor3={new Color3(0, 0, 0)}
				BackgroundTransparency={0.5}
				Size={UDim2.fromScale(1, 1)}
				Event={{ Activated: () => props.onClose() }}
			/>
			<Panel
				title={props.title}
				size={UDim2.fromOffset(props.width ?? 640, props.height ?? 480)}
				position={UDim2.fromScale(0.5, 0.5)}
				anchor={new Vector2(0.5, 0.5)}
				onClose={props.onClose}
			>
				{props.children}
			</Panel>
		</frame>
	);
}
