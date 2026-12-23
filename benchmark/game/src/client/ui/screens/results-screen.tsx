import React from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { Players } from "@rbxts/services";
import { lastSummary, phase } from "../../store/round";
import { PlayerRoundStats } from "../../../shared/types/rounds";
import { getArena } from "../../../shared/config/arenas";
import { RoundScoreboard } from "../../../shared/domain/rounds/scoring";
import { abbreviate, duration } from "../../../shared/util/format";
import { THEME } from "../theme";
import { Panel } from "../components/panel";
import { Text } from "../components/text";

const COLUMNS: ReadonlyArray<[label: string, read: (row: PlayerRoundStats) => string]> = [
	["Kills", (row) => tostring(row.kills)],
	["Damage", (row) => abbreviate(row.damageDealt)],
	["Taken", (row) => abbreviate(row.damageTaken)],
	["Deaths", (row) => tostring(row.deaths)],
	["Coins", (row) => abbreviate(row.coinsEarned)],
	["Score", (row) => abbreviate(RoundScoreboard.score(row))],
];

function Row(props: { row: PlayerRoundStats; order: number; mvp: boolean }) {
	const name = Players.GetPlayerByUserId(props.row.userId)?.DisplayName ?? `Player ${props.row.userId}`;
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 24)} LayoutOrder={props.order}>
			<uilistlayout FillDirection={Enum.FillDirection.Horizontal} SortOrder={Enum.SortOrder.LayoutOrder} />
			<Text text={props.mvp ? `${name} (MVP)` : name} width={new UDim(0, 180)} color={props.mvp ? THEME.accent : THEME.text} order={0} />
			{COLUMNS.map(([label, read], index) => (
				<Text key={label} text={read(props.row)} width={new UDim(0, 70)} order={index + 1} />
			))}
		</frame>
	);
}

/** What each player did in the round that just ended, while the results phase lasts. */
export function ResultsScreen() {
	const current = useAtom(phase);
	const summary = useAtom(lastSummary);
	if (current.name !== "results" || summary === undefined) return <></>;
	const arena = getArena(summary.arena);
	return (
		<Panel
			title={`${arena?.name ?? "Arena"}: ${summary.wavesCleared} waves in ${duration(summary.duration)}`}
			size={UDim2.fromOffset(640, 120 + summary.players.size() * 28)}
			position={UDim2.fromScale(0.5, 0.55)}
			anchor={new Vector2(0.5, 0.5)}
			gap={4}
		>
			<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 22)} LayoutOrder={-1}>
				<uilistlayout FillDirection={Enum.FillDirection.Horizontal} SortOrder={Enum.SortOrder.LayoutOrder} />
				<Text text="Player" width={new UDim(0, 180)} color={THEME.textMuted} size="small" order={0} />
				{COLUMNS.map(([label], index) => (
					<Text key={label} text={label} width={new UDim(0, 70)} color={THEME.textMuted} size="small" order={index + 1} />
				))}
			</frame>
			{summary.players.map((row, index) => (
				<Row key={tostring(row.userId)} row={row} order={index} mvp={index === 0 && summary.players.size() > 1} />
			))}
		</Panel>
	);
}
