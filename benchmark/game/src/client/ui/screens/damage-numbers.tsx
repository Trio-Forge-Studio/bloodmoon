import React, { useBinding, useEffect } from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { RunService, Workspace } from "@rbxts/services";
import { recentHits } from "../../store/round";
import { settings } from "../../store/data";
import { HitReport } from "../../../shared/types/combat";
import { STATUS_EFFECTS } from "../../../shared/config/status-effects";
import { THEME } from "../theme";

const LIFETIME = 0.9;

function colorOf(report: HitReport): Color3 {
	if (report.target.type === "player") return THEME.danger;
	if (report.effect !== undefined) return STATUS_EFFECTS[report.effect].color;
	return report.critical ? THEME.accent : THEME.text;
}

/** One number that rises from where the hit landed and fades out. */
function DamageNumber(props: { report: HitReport }) {
	const [age, setAge] = useBinding(0);
	const [place, setPlace] = useBinding(new Vector3(0, 0, -1));
	useEffect(() => {
		let elapsed = 0;
		const connection = RunService.RenderStepped.Connect((dt) => {
			elapsed += dt;
			if (elapsed > LIFETIME) {
				setAge(1);
				connection.Disconnect();
				return;
			}
			setAge(elapsed / LIFETIME);
			const camera = Workspace.CurrentCamera;
			if (camera) {
				const [point, visible] = camera.WorldToViewportPoint(props.report.position.add(new Vector3(0, 2 + elapsed * 2, 0)));
				setPlace(visible ? point : new Vector3(0, 0, -1));
			}
		});
		return () => connection.Disconnect();
	}, []);
	return (
		<textlabel
			BackgroundTransparency={1}
			AnchorPoint={new Vector2(0.5, 0.5)}
			Position={place.map((point) => UDim2.fromOffset(point.X, point.Y))}
			Visible={place.map((point) => point.Z > 0)}
			Size={UDim2.fromOffset(80, 30)}
			FontFace={THEME.fontBold}
			Text={props.report.killed ? `${props.report.damage}!` : tostring(props.report.damage)}
			TextColor3={colorOf(props.report)}
			TextSize={props.report.critical ? 28 : 20}
			TextStrokeTransparency={0.4}
			TextTransparency={age.map((t) => math.clamp((t - 0.5) * 2, 0, 1))}
		/>
	);
}

/** The hits keep their objects while they stay in the list, so they can be told apart by identity. */
const keys = new Map<HitReport, number>();
let nextKey = 1;

function keyOf(report: HitReport) {
	let key = keys.get(report);
	if (key === undefined) {
		key = nextKey++;
		keys.set(report, key);
	}
	return key;
}

/** Floating numbers for recent hits, unless the player turned them off. */
export function DamageNumbers() {
	const hits = useAtom(recentHits);
	const options = useAtom(settings);
	useEffect(() => {
		const kept = new Set(hits);
		for (const [report] of keys) if (!kept.has(report)) keys.delete(report);
	}, [hits]);
	if (options?.damageNumbers === false) return <></>;
	return (
		<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
			{hits.map((report) => (
				<DamageNumber key={tostring(keyOf(report))} report={report} />
			))}
		</frame>
	);
}
