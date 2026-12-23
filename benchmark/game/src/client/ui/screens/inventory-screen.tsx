import React, { useMemo, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { equipment, inventory, playerData } from "../../store/data";
import { selectedSlot } from "../../store/ui";
import { Events } from "../../network";
import { getItem } from "../../../shared/config/items";
import { GAME } from "../../../shared/config/game";
import { ItemKind, ItemStack, EquipSlot } from "../../../shared/types/items";
import { StatName } from "../../../shared/types/stats";
import { arrange, SortMode } from "../../../shared/domain/inventory/sorting";
import { computeStats } from "../../../shared/domain/inventory/stats";
import { isEquipped } from "../../../shared/domain/inventory/equipment";
import { quoteSale } from "../../../shared/domain/economy/pricing";
import { sellStack } from "../../shop/trade";
import { Modal } from "../components/modal";
import { Tabs } from "../components/tabs";
import { Button } from "../components/button";
import { ItemSlot } from "../components/item-slot";
import { Text } from "../components/text";
import { CurrencyLabel } from "../components/currency-label";
import { THEME } from "../theme";

type Filter = "all" | ItemKind;

const FILTERS: ReadonlyArray<{ readonly id: Filter; readonly label: string }> = [
	{ id: "all", label: "All" },
	{ id: "weapon", label: "Weapons" },
	{ id: "armor", label: "Armor" },
	{ id: "consumable", label: "Items" },
	{ id: "material", label: "Materials" },
];

const SORTS: ReadonlyArray<SortMode> = ["rarity", "kind", "name", "newest"];

const SHOWN_STATS: ReadonlyArray<readonly [StatName, string]> = [
	["maxHealth", "Health"],
	["attack", "Attack"],
	["defense", "Defense"],
	["speed", "Speed"],
];

function StatsColumn() {
	const data = useAtom(playerData);
	const stats = useMemo(() => (data ? computeStats(data) : undefined), [data]);
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(0, 160, 1, 0)} LayoutOrder={1}>
			<uilistlayout Padding={new UDim(0, 6)} SortOrder={Enum.SortOrder.LayoutOrder} />
			<Text text="Stats" bold order={0} />
			{stats &&
				SHOWN_STATS.map(([stat, label], index) => (
					<Text key={stat} text={`${label}: ${math.floor(stats[stat])}`} size="small" color={THEME.textMuted} order={index + 1} />
				))}
		</frame>
	);
}

function Actions({ stack }: { stack: ItemStack }) {
	const data = useAtom(playerData);
	const definition = getItem(stack.item);
	if (!definition || !data) return <frame BackgroundTransparency={1} />;
	const quote = quoteSale(data, stack, 1);
	const wearing = isEquipped(data, stack.key);
	const wearable = definition.kind === "weapon" || definition.kind === "armor";
	return (
		<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 40)} LayoutOrder={3}>
			<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 8)} SortOrder={Enum.SortOrder.LayoutOrder} />
			{wearable && (
				<Button
					text={wearing ? "Unequip" : "Equip"}
					order={0}
					onClick={() => (wearing ? Events.unequip.fire(definition.slot as EquipSlot) : Events.equip.fire(stack.key))}
				/>
			)}
			{definition.kind === "consumable" && <Button text="Use" order={0} onClick={() => Events.useItem.fire(stack.key)} />}
			<Button
				text={quote.ok ? `Sell (${quote.unit})` : "Sell"}
				variant="secondary"
				disabled={!quote.ok}
				order={1}
				onClick={() => {
					sellStack(stack.key, 1);
				}}
			/>
			<Button text="Drop" variant="danger" order={2} onClick={() => Events.dropItem.fire(stack.key, stack.amount)} />
		</frame>
	);
}

export function InventoryScreen(props: { onClose: () => void }) {
	const stacks = useAtom(inventory);
	const worn = useAtom(equipment);
	const selected = useAtom(selectedSlot);
	const data = useAtom(playerData);
	const [filter, setFilter] = useState<Filter>("all");
	const [sortIndex, setSortIndex] = useState(0);

	const shown = useMemo(() => {
		const kinds = filter === "all" ? undefined : new Set<ItemKind>([filter]);
		return arrange(stacks, SORTS[sortIndex], { kinds });
	}, [stacks, filter, sortIndex]);

	const wornKeys = useMemo(() => {
		const keys = new Set<number>();
		for (const [, key] of pairs(worn)) keys.add(key);
		return keys;
	}, [worn]);

	const selectedStack = selected !== undefined ? stacks.find((s) => s.key === selected) : undefined;

	return (
		<Modal title={`Inventory (${stacks.size()}/${GAME.inventorySize})`} width={760} height={520} onClose={props.onClose}>
			<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 36)} LayoutOrder={0}>
				<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 8)} SortOrder={Enum.SortOrder.LayoutOrder} />
				<Tabs tabs={FILTERS} selected={filter} onSelect={setFilter} />
				<Button
					text={`Sort: ${SORTS[sortIndex]}`}
					variant="ghost"
					size={UDim2.fromOffset(130, 34)}
					onClick={() => setSortIndex((i) => (i + 1) % SORTS.size())}
				/>
			</frame>
			<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 1, -100)} LayoutOrder={1}>
				<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 12)} SortOrder={Enum.SortOrder.LayoutOrder} />
				<scrollingframe
					BackgroundTransparency={1}
					Size={new UDim2(1, -172, 1, 0)}
					CanvasSize={new UDim2()}
					AutomaticCanvasSize={Enum.AutomaticSize.Y}
					ScrollBarThickness={6}
					LayoutOrder={0}
				>
					<uigridlayout CellSize={UDim2.fromOffset(64, 64)} CellPadding={UDim2.fromOffset(6, 6)} SortOrder={Enum.SortOrder.LayoutOrder} />
					{shown.map((stack, index) => (
						<ItemSlot
							key={`slot${stack.key}`}
							stack={stack}
							order={index}
							equipped={wornKeys.has(stack.key)}
							selected={stack.key === selected}
							onClick={(clicked) => selectedSlot(clicked.key === selected ? undefined : clicked.key)}
							onRightClick={(clicked) => Events.useItem.fire(clicked.key)}
						/>
					))}
				</scrollingframe>
				<StatsColumn />
			</frame>
			{selectedStack ? (
				<Actions stack={selectedStack} />
			) : (
				<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 40)} LayoutOrder={3}>
					{data && <CurrencyLabel currency="coins" amount={data.wallet.coins} />}
				</frame>
			)}
		</Modal>
	);
}
