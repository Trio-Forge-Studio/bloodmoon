// A generic function component infers its type argument from its props.
import React, { useState } from "@rbxts/react";

function Tabs<T extends string>(props: { tabs: ReadonlyArray<{ id: T }>; selected: T; onSelect: (id: T) => void }) {
	return <frame />;
}

const TABS: ReadonlyArray<{ id: "a" | "b" }> = [{ id: "a" }, { id: "b" }];

export function Screen() {
	const [tab, setTab] = useState<"a" | "b">("a");
	return <Tabs tabs={TABS} selected={tab} onSelect={setTab} />;
}
