import React, { useEffect, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { phase, phaseDeadline, bossAlive } from "../../store/round";
import { RoundPhase } from "../../../shared/types/rounds";
import { duration } from "../../../shared/util/format";
import { THEME } from "../theme";
import { useCountdown } from "../hooks/use-countdown";
import { Text } from "../components/text";

const SHOWN_FOR = 3;

function headline(current: RoundPhase): [title: string, color: Color3] | undefined {
	switch (current.name) {
		case "intermission":
			return ["The lanterns are lit", THEME.accent];
		case "wave":
			return [`Wave ${current.wave}`, THEME.danger];
		case "breather":
			return ["Catch your breath", THEME.success];
		case "results":
			return [current.outcome === "victory" ? "Victory" : "The light goes out", current.outcome === "victory" ? THEME.success : THEME.danger];
		default:
			return undefined;
	}
}

/** A title across the middle of the screen when the round moves on, and a timer while waiting. */
export function RoundBanner() {
	const current = useAtom(phase);
	const deadline = useAtom(phaseDeadline);
	const boss = useAtom(bossAlive);
	const left = useCountdown(deadline);
	const [visible, setVisible] = useState(false);
	const key = current.name === "wave" || current.name === "breather" ? `${current.name}${current.wave}` : current.name;

	useEffect(() => {
		setVisible(true);
		const timer = task.delay(SHOWN_FOR, () => setVisible(false));
		return () => task.cancel(timer);
	}, [key]);

	const shown = headline(current);
	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			{visible && shown && (
				<Text
					text={shown[0]}
					size="huge"
					bold
					color={shown[1]}
					alignX={Enum.TextXAlignment.Center}
					anchor={new Vector2(0.5, 0.5)}
					position={UDim2.fromScale(0.5, 0.3)}
				/>
			)}
			{deadline !== undefined && left > 0 && (
				<Text
					text={duration(left)}
					size="title"
					color={THEME.textMuted}
					alignX={Enum.TextXAlignment.Center}
					anchor={new Vector2(0.5, 0)}
					position={new UDim2(0.5, 0, 0, 48)}
				/>
			)}
			{boss && (
				<Text
					text="The Wraith walks"
					size="title"
					bold
					color={THEME.danger}
					alignX={Enum.TextXAlignment.Center}
					anchor={new Vector2(0.5, 0)}
					position={new UDim2(0.5, 0, 0, 80)}
				/>
			)}
		</frame>
	);
}
