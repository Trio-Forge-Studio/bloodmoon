import React, { memo, FC } from "@rbxts/react";

const Item: FC<{ name: string; order?: number }> = ({ name, order = 1 }) => <textlabel Text={name} LayoutOrder={order} />;
const Fast = memo(Item, (p, n) => p.name === n.name);
export const L = ({ items }: { items: ReadonlyMap<string, number> }) => {
	const out = new Array<React.Element>();
	items.forEach((v, k) => out.push(<Fast key={k} name={k} order={v} />));
	return <>{out}<uilistlayout SortOrder="LayoutOrder" /></>;
};
