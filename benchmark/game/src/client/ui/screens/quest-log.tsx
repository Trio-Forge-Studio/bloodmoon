import React, { useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { playerData } from "../../store/data";
import { pushNotification, trackedQuest } from "../../store/ui";
import { Functions } from "../../network";
import { QuestId } from "../../../shared/types/ids";
import { QuestCadence, QuestDefinition, QuestReward, QuestState } from "../../../shared/types/quests";
import { QUESTS } from "../../../shared/config/quests";
import { getItem } from "../../../shared/config/items";
import { objectivesOf } from "../../../shared/domain/quests/factory";
import { availableStory, checkAvailable, describeBlock } from "../../../shared/domain/quests/availability";
import { abbreviate } from "../../../shared/util/format";
import { THEME } from "../theme";
import { Modal } from "../components/modal";
import { Tabs } from "../components/tabs";
import { ListRow } from "../components/list-row";
import { ProgressBar } from "../components/progress-bar";
import { Button } from "../components/button";
import { Text } from "../components/text";

const TABS: ReadonlyArray<{ readonly id: QuestCadence; readonly label: string }> = [
	{ id: "story", label: "Story" },
	{ id: "daily", label: "Daily" },
	{ id: "weekly", label: "Weekly" },
];

function rewardText({ coins, experience, items = [] }: QuestReward) {
	const parts = new Array<string>();
	if (coins !== undefined) parts.push(`${abbreviate(coins)} coins`);
	if (experience !== undefined) parts.push(`${abbreviate(experience)} XP`);
	for (const { item, amount } of items) parts.push(`${amount}x ${getItem(item)?.name ?? item}`);
	return parts.join(" · ");
}

interface QuestRowProps {
	quest: QuestDefinition;
	state: QuestState;
	tracked: boolean;
	order: number;
}

function QuestRow({ quest, state, tracked, order }: QuestRowProps) {
	const [claiming, setClaiming] = useState(false);
	const claim = () => {
		setClaiming(true);
		Functions.claimQuest
			.invoke(quest.id)
			.then((claimed) => {
				if (!claimed) pushNotification({ tone: "error", title: "Could not claim", body: quest.title, duration: 3 });
			})
			.finally(() => setClaiming(false));
	};
	const trailing = state.completed ? (
		<Button text={claiming ? "..." : "Claim"} disabled={claiming} onClick={claim} size={UDim2.fromOffset(140, 36)} />
	) : (
		<Button
			text={tracked ? "Tracking" : "Track"}
			variant={tracked ? "primary" : "secondary"}
			onClick={() => trackedQuest(tracked ? undefined : quest.id)}
			size={UDim2.fromOffset(140, 36)}
		/>
	);
	return (
		<ListRow title={quest.title} subtitle={`${quest.summary}  —  ${rewardText(quest.reward)}`} trailing={trailing} highlight={tracked} order={order}>
			{objectivesOf(quest).map((objective, index) => {
				const progress = state.progress[index] ?? 0;
				return (
					<ProgressBar
						key={`objective${index}`}
						value={objective.fraction(progress)}
						max={1}
						color={objective.isDone(progress) ? THEME.success : THEME.accent}
						label={`${objective.describe()}  ${objective.progressText(progress)}`}
						order={index + 2}
					/>
				);
			})}
		</ListRow>
	);
}

export function QuestLog(props: { onClose: () => void }) {
	const data = useAtom(playerData);
	const tracked = useAtom(trackedQuest);
	const [tab, setTab] = useState<QuestCadence>("story");
	if (!data) return <Modal title="Quests" onClose={props.onClose} />;

	const active = data.quests
		.map((state) => [QUESTS.get(state.id), state] as const)
		.filter((pair): pair is readonly [QuestDefinition, QuestState] => pair[0] !== undefined && pair[0].cadence === tab);
	const locked = new Array<[QuestDefinition, string]>();
	if (tab === "story") {
		const startable = new Set<QuestId>(availableStory(data).map((q) => q.id));
		for (const [, quest] of QUESTS) {
			if (quest.cadence !== "story" || startable.has(quest.id)) continue;
			const check = checkAvailable(data, quest);
			if (!check.ok && check.error.reason !== "active" && check.error.reason !== "done") {
				locked.push([quest, describeBlock(check.error)]);
			}
		}
	}

	return (
		<Modal title="Quests" width={720} height={560} onClose={props.onClose}>
			<Tabs tabs={TABS} selected={tab} onSelect={setTab} order={0} />
			<scrollingframe
				BackgroundTransparency={1}
				Size={new UDim2(1, 0, 1, -48)}
				CanvasSize={new UDim2()}
				AutomaticCanvasSize={Enum.AutomaticSize.Y}
				ScrollBarThickness={6}
				LayoutOrder={1}
			>
				<uilistlayout Padding={new UDim(0, 8)} SortOrder={Enum.SortOrder.LayoutOrder} />
				{active.isEmpty() && locked.isEmpty() && <Text text="Nothing here right now." color={THEME.textMuted} />}
				{active.map(([quest, state], index) => (
					<QuestRow key={quest.id} quest={quest} state={state} tracked={tracked === quest.id} order={index} />
				))}
				{locked.map(([quest, why], index) => (
					<ListRow key={quest.id} title={quest.title} subtitle={`Locked: ${why}`} order={active.size() + index} />
				))}
			</scrollingframe>
		</Modal>
	);
}
