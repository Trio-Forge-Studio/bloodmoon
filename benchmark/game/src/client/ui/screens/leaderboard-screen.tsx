import React, { useState } from "@rbxts/react";
import { Players } from "@rbxts/services";
import { Functions } from "../../network";
import { LeaderboardStat } from "../../../shared/types/leaderboard";
import { abbreviate } from "../../../shared/util/format";
import { THEME } from "../theme";
import { Modal } from "../components/modal";
import { Tabs } from "../components/tabs";
import { ListRow } from "../components/list-row";
import { Button } from "../components/button";
import { Text } from "../components/text";
import { useAsync } from "../hooks/use-async";

const TABS: ReadonlyArray<{ readonly id: LeaderboardStat; readonly label: string }> = [
	{ id: "kills", label: "Kills" },
	{ id: "wavesCleared", label: "Waves" },
	{ id: "roundsWon", label: "Wins" },
	{ id: "level", label: "Level" },
];

const MEDALS = [THEME.coins, Color3.fromRGB(200, 200, 210), Color3.fromRGB(205, 127, 50)];

export function LeaderboardScreen(props: { onClose: () => void }) {
	const [stat, setStat] = useState<LeaderboardStat>("kills");
	const [state, reload] = useAsync(() => Functions.getLeaderboard.invoke(stat), [stat]);
	const me = Players.LocalPlayer.UserId;

	let body: React.Element;
	if (state.status === "pending") {
		body = <Text text="Loading..." color={THEME.textMuted} />;
	} else if (state.status === "rejected") {
		body = <Button text="Retry" variant="secondary" onClick={reload} />;
	} else {
		body = (
			<>
				{state.value.map(({ userId, name, value, rank }, index) => (
					<ListRow
						key={tostring(userId)}
						title={`#${rank}  ${name}`}
						highlight={userId === me}
						height={40}
						order={index}
						trailing={
							<Text
								text={stat === "level" ? `${value % 1000}${value >= 1000 ? ` (P${math.floor(value / 1000)})` : ""}` : abbreviate(value)}
								bold
								color={MEDALS[rank - 1] ?? THEME.text}
								alignX={Enum.TextXAlignment.Right}
								anchor={new Vector2(1, 0.5)}
								position={UDim2.fromScale(1, 0.5)}
							/>
						}
					/>
				))}
			</>
		);
	}

	return (
		<Modal title="Leaderboard" width={520} height={560} onClose={props.onClose}>
			<Tabs tabs={TABS} selected={stat} onSelect={setStat} order={0} />
			<scrollingframe
				BackgroundTransparency={1}
				Size={new UDim2(1, 0, 1, -48)}
				CanvasSize={new UDim2()}
				AutomaticCanvasSize={Enum.AutomaticSize.Y}
				ScrollBarThickness={6}
				LayoutOrder={1}
			>
				<uilistlayout Padding={new UDim(0, 6)} SortOrder={Enum.SortOrder.LayoutOrder} />
				{body}
			</scrollingframe>
		</Modal>
	);
}
