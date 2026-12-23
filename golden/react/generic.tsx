import React from "@rbxts/react";

function List<T extends defined>(props: { items: T[]; draw: (t: T, i: number) => React.Element }) { return <scrollingframe>{props.items.map((v, i) => props.draw(v, i))}</scrollingframe>; }
export const a = <List items={[{ n: 1 }]} draw={(t, i) => <textlabel key={i} Text={`${t.n}`} />} />;
export const b = <List<string> items={["a"]} draw={t => <textlabel Text={t} />} />;
