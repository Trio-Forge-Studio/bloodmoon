import React from "@rbxts/react";
import { THEME } from "../theme";
import { Corner } from "./corner";
import { Text } from "./text";

export interface ToggleProps {
	label: string;
	value: boolean;
	onChange: (value: boolean) => void;
	order?: number;
}

export function Toggle({ label, value, onChange, order }: ToggleProps) {
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 32)} LayoutOrder={order}>
			<Text text={label} position={UDim2.fromScale(0, 0.5)} anchor={new Vector2(0, 0.5)} />
			<textbutton
				Text=""
				AutoButtonColor={false}
				AnchorPoint={new Vector2(1, 0.5)}
				Position={UDim2.fromScale(1, 0.5)}
				Size={UDim2.fromOffset(52, 26)}
				BackgroundColor3={value ? THEME.success : THEME.border}
				Event={{ Activated: () => onChange(!value) }}
			>
				<Corner radius={new UDim(1, 0)} />
				<frame
					BackgroundColor3={THEME.text}
					Size={UDim2.fromOffset(20, 20)}
					AnchorPoint={new Vector2(value ? 1 : 0, 0.5)}
					Position={new UDim2(value ? 1 : 0, value ? -3 : 3, 0.5, 0)}
				>
					<Corner radius={new UDim(1, 0)} />
				</frame>
			</textbutton>
		</frame>
	);
}
