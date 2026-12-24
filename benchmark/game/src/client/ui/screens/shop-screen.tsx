import React, { useEffect, useState } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { playerData, wallet } from "../../store/data";
import { rotation } from "../../store/ui";
import { getItem } from "../../../shared/config/items";
import { rarityStyle } from "../../../shared/config/rarity";
import { ShopOffer } from "../../../shared/types/shop";
import { getOffer } from "../../../shared/domain/economy/rotation";
import { remainingFor } from "../../../shared/domain/economy/receipts";
import { canAfford } from "../../../shared/domain/economy/wallet";
import { duration } from "../../../shared/util/format";
import { purchaseOffer } from "../../shop/trade";
import { Modal } from "../components/modal";
import { Button } from "../components/button";
import { Text } from "../components/text";
import { CurrencyLabel } from "../components/currency-label";
import { Corner, Padding, Stroke } from "../components/corner";
import { THEME } from "../theme";

function OfferCard({ offer, rotationIndex, order }: { offer: ShopOffer; rotationIndex: number; order: number }) {
	const data = useAtom(playerData);
	const money = useAtom(wallet);
	const [buying, setBuying] = useState(false);
	const definition = getItem(offer.item);
	if (!definition) return <frame BackgroundTransparency={1} />;

	const style = rarityStyle(definition.rarity);
	const left = data ? remainingFor(data.purchases, rotationIndex, offer) : 0;
	const lowLevel = offer.minLevel !== undefined && (data?.progression.level ?? 1) < offer.minLevel;
	const affordable = canAfford(money, offer.price);
	const label = lowLevel ? `Level ${offer.minLevel}` : left <= 0 ? "Sold out" : buying ? "..." : "Buy";

	return (
		<frame BackgroundColor3={THEME.surfaceRaised} LayoutOrder={order}>
			<Corner />
			<Stroke color={offer.featured ? THEME.accent : style.color} thickness={offer.featured ? 2 : 1} />
			<Padding all={10} />
			<uilistlayout Padding={new UDim(0, 4)} SortOrder={Enum.SortOrder.LayoutOrder} />
			<Text text={offer.amount > 1 ? `${definition.name} x${offer.amount}` : definition.name} bold color={style.color} order={0} />
			<Text text={definition.description} size="small" color={THEME.textMuted} wrap width={new UDim(1, 0)} order={1} />
			<CurrencyLabel currency={offer.price.currency} amount={offer.price.amount} unaffordable={!affordable} order={2} />
			{offer.limit !== undefined && <Text text={`${left} left`} size="small" color={THEME.textMuted} order={3} />}
			<Button
				text={label}
				order={4}
				size={UDim2.fromOffset(120, 32)}
				disabled={buying || lowLevel || left <= 0 || !affordable}
				onClick={() => {
					setBuying(true);
					purchaseOffer(offer.id).finally(() => setBuying(false));
				}}
			/>
		</frame>
	);
}

export function ShopScreen(props: { onClose: () => void }) {
	const current = useAtom(rotation);
	const money = useAtom(wallet);
	const [now, setNow] = useState(os.time());

	useEffect(() => {
		let alive = true;
		task.spawn(() => {
			while (alive) {
				task.wait(1);
				setNow(os.time());
			}
		});
		return () => {
			alive = false;
		};
	}, []);

	const offers = new Array<ShopOffer>();
	if (current) {
		for (const id of current.offers) {
			const offer = getOffer(id);
			if (offer) offers.push(offer);
		}
	}
	offers.sort((a, b) => (a.featured === true) !== (b.featured === true) ? a.featured === true : a.price.amount < b.price.amount);

	return (
		<Modal title="Shop" width={820} height={560} onClose={props.onClose}>
			<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 24)} LayoutOrder={0}>
				<uilistlayout FillDirection={Enum.FillDirection.Horizontal} Padding={new UDim(0, 16)} SortOrder={Enum.SortOrder.LayoutOrder} />
				<CurrencyLabel currency="coins" amount={money.coins} order={0} />
				<CurrencyLabel currency="gems" amount={money.gems} order={1} />
				{current && <Text text={`New stock in ${duration(current.endsAt - now)}`} size="small" color={THEME.textMuted} order={2} />}
			</frame>
			<scrollingframe
				BackgroundTransparency={1}
				Size={new UDim2(1, 0, 1, -32)}
				CanvasSize={new UDim2()}
				AutomaticCanvasSize={Enum.AutomaticSize.Y}
				ScrollBarThickness={6}
				LayoutOrder={1}
			>
				<uigridlayout CellSize={UDim2.fromOffset(240, 170)} CellPadding={UDim2.fromOffset(10, 10)} SortOrder={Enum.SortOrder.LayoutOrder} />
				{current === undefined && <Text text="Loading the shop..." color={THEME.textMuted} />}
				{current &&
					offers.map((offer, index) => <OfferCard key={offer.id} offer={offer} rotationIndex={current.index} order={index} />)}
			</scrollingframe>
		</Modal>
	);
}
