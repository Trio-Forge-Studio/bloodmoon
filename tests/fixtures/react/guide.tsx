import React, { useState } from "@rbxts/react";

export function App() {
	const [clicks, setClicks] = useState(0);
	return (
		<screengui ResetOnSpawn={false}>
			<textbutton
				Text={`Clicked ${clicks} times`}
				TextSize={24}
				Size={UDim2.fromOffset(240, 60)}
				Position={UDim2.fromScale(0.5, 0.8)}
				AnchorPoint={new Vector2(0.5, 0.5)}
				Event={{ Activated: () => setClicks(clicks + 1) }}
			/>
		</screengui>
	);
}
