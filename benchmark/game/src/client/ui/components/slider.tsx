import React, { useEffect, useRef, useState } from "@rbxts/react";
import { UserInputService } from "@rbxts/services";
import { THEME } from "../theme";
import { Corner } from "./corner";
import { Text } from "./text";
import { percentText } from "../../../shared/util/format";
import { roundTo } from "../../../shared/util/math";

export interface SliderProps {
	label: string;
	value: number;
	min?: number;
	max?: number;
	step?: number;
	/** Called once the drag ends, so that a server is not told every frame. */
	onChange: (value: number) => void;
	order?: number;
}

export function Slider(props: SliderProps) {
	const { min = 0, max = 1, step = 0.05 } = props;
	const [shown, setShown] = useState(props.value);
	const [dragging, setDragging] = useState(false);
	const track = useRef<Frame>();

	useEffect(() => {
		if (!dragging) setShown(props.value);
	}, [props.value]);

	const valueAt = (x: number) => {
		const bar = track.current;
		if (!bar) return shown;
		const fraction = math.clamp((x - bar.AbsolutePosition.X) / bar.AbsoluteSize.X, 0, 1);
		return math.clamp(roundTo(min + fraction * (max - min), step), min, max);
	};

	useEffect(() => {
		if (!dragging) return;
		const moved = UserInputService.InputChanged.Connect((input) => {
			if (input.UserInputType === Enum.UserInputType.MouseMovement || input.UserInputType === Enum.UserInputType.Touch) {
				setShown(valueAt(input.Position.X));
			}
		});
		const ended = UserInputService.InputEnded.Connect((input) => {
			if (input.UserInputType === Enum.UserInputType.MouseButton1 || input.UserInputType === Enum.UserInputType.Touch) {
				setDragging(false);
				props.onChange(valueAt(input.Position.X));
			}
		});
		return () => {
			moved.Disconnect();
			ended.Disconnect();
		};
	}, [dragging]);

	const fraction = max === min ? 0 : (shown - min) / (max - min);
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 44)} LayoutOrder={props.order}>
			<Text text={props.label} />
			<Text
				text={max === 1 && min === 0 ? percentText(shown) : tostring(shown)}
				color={THEME.textMuted}
				alignX={Enum.TextXAlignment.Right}
				anchor={new Vector2(1, 0)}
				position={UDim2.fromScale(1, 0)}
			/>
			<frame
				ref={track}
				BackgroundColor3={THEME.background}
				Position={UDim2.fromOffset(0, 28)}
				Size={new UDim2(1, 0, 0, 8)}
				Event={{
					InputBegan: (_, input) => {
						if (input.UserInputType === Enum.UserInputType.MouseButton1 || input.UserInputType === Enum.UserInputType.Touch) {
							setDragging(true);
							setShown(valueAt(input.Position.X));
						}
					},
				}}
			>
				<Corner radius={new UDim(1, 0)} />
				<frame BackgroundColor3={THEME.accent} Size={UDim2.fromScale(fraction, 1)}>
					<Corner radius={new UDim(1, 0)} />
				</frame>
				<frame
					BackgroundColor3={THEME.text}
					AnchorPoint={new Vector2(0.5, 0.5)}
					Position={UDim2.fromScale(fraction, 0.5)}
					Size={UDim2.fromOffset(16, 16)}
				>
					<Corner radius={new UDim(1, 0)} />
				</frame>
			</frame>
		</frame>
	);
}
