import React, { useMemo, useState } from "@rbxts/react";
import { Modal } from "../components/modal";
import { Tabs } from "../components/tabs";
import { Text } from "../components/text";
import { Button } from "../components/button";
import { CODEX_PAGES } from "../codex/pages";
import { CodexPage } from "../codex/types";
import { groupBy } from "../../../shared/util/array";
import { THEME } from "../theme";

type Category = CodexPage["category"];

const CATEGORIES: ReadonlyArray<{ readonly id: Category; readonly label: string }> = [
	{ id: "bestiary", label: "Bestiary" },
	{ id: "armory", label: "Armory" },
	{ id: "regions", label: "Regions" },
	{ id: "events", label: "Events" },
];

/** Everything the player has read about the world, a page per region, creature and event. */
export function CodexScreen(props: { onClose: () => void }) {
	const [category, setCategory] = useState<Category>("bestiary");
	const [pageId, setPageId] = useState<string | undefined>(undefined);
	const byCategory = useMemo(() => groupBy(CODEX_PAGES, (page) => page.category), []);
	const pages = [...(byCategory.get(category) ?? [])].sort((a, b) => a.order < b.order);
	const page = pages.find((p) => p.id === pageId) ?? pages[0];

	return (
		<Modal title="Codex" width={820} height={560} onClose={props.onClose}>
			<Tabs
				tabs={CATEGORIES}
				selected={category}
				onSelect={(id) => {
					setCategory(id);
					setPageId(undefined);
				}}
				order={0}
			/>
			<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 1, -48)} LayoutOrder={1}>
				<scrollingframe
					BackgroundTransparency={1}
					Size={new UDim2(0, 220, 1, 0)}
					AutomaticCanvasSize={Enum.AutomaticSize.Y}
					CanvasSize={new UDim2()}
					ScrollBarThickness={4}
				>
					<uilistlayout Padding={new UDim(0, 4)} SortOrder={Enum.SortOrder.LayoutOrder} />
					{pages.map((p, index) => (
						<Button
							key={p.id}
							text={p.title}
							order={index}
							size={new UDim2(1, -8, 0, 32)}
							variant={p === page ? "primary" : "ghost"}
							onClick={() => setPageId(p.id)}
						/>
					))}
				</scrollingframe>
				<frame BackgroundTransparency={1} Position={UDim2.fromOffset(232, 0)} Size={new UDim2(1, -232, 1, 0)}>
					{page ? page.render() : <Text text="Nothing written here yet." color={THEME.textMuted} />}
				</frame>
			</frame>
		</Modal>
	);
}
