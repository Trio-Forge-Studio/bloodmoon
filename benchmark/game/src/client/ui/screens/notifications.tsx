import React from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { dismissNotification, notifications } from "../../store/ui";
import { Notification, NotificationTone } from "../../../shared/types/notifications";
import { THEME } from "../theme";
import { Corner, Padding, Stroke } from "../components/corner";
import { Text } from "../components/text";

const TONES: { readonly [T in NotificationTone]: Color3 } = {
	info: THEME.textMuted,
	success: THEME.success,
	warning: THEME.accent,
	error: THEME.danger,
	reward: THEME.coins,
};

function Toast({ notification, order }: { notification: Notification; order: number }) {
	const color = TONES[notification.tone];
	return (
		<textbutton
			Text=""
			AutoButtonColor={false}
			BackgroundColor3={THEME.surface}
			Size={UDim2.fromOffset(300, 0)}
			AutomaticSize={Enum.AutomaticSize.Y}
			LayoutOrder={order}
			Event={{ Activated: () => dismissNotification(notification.id) }}
		>
			<Corner />
			<Stroke color={color} />
			<Padding all={10} />
			<frame BackgroundColor3={color} Size={new UDim2(0, 4, 1, 0)} Position={UDim2.fromOffset(-6, 0)} BorderSizePixel={0} />
			<uilistlayout Padding={new UDim(0, 2)} SortOrder={Enum.SortOrder.LayoutOrder} />
			<Text text={notification.title} bold color={color} order={0} />
			{notification.body !== undefined && <Text text={notification.body} size="small" wrap width={new UDim(1, 0)} order={1} />}
		</textbutton>
	);
}

/** Toasts in the top right corner, newest at the bottom; a click dismisses one. */
export function Notifications() {
	const list = useAtom(notifications);
	return (
		<frame
			BackgroundTransparency={1}
			AnchorPoint={new Vector2(1, 0)}
			Position={new UDim2(1, -16, 0, 64)}
			Size={UDim2.fromOffset(300, 0)}
			AutomaticSize={Enum.AutomaticSize.Y}
			ZIndex={20}
		>
			<uilistlayout Padding={new UDim(0, 8)} SortOrder={Enum.SortOrder.LayoutOrder} />
			{list.map((notification, index) => (
				<Toast key={tostring(notification.id)} notification={notification} order={index} />
			))}
		</frame>
	);
}
