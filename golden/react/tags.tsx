import React, { ReactNode } from "@rbxts/react";

const tags = { a: "frame", b: "textlabel" } as const;
export function T({ big }: { big: boolean }) { const Tag = big ? "frame" : "imagelabel"; return <Tag Visible={big} />; }
export const s = new Map<string, ReactNode>([["a", <frame />]]);
export const a = <frame>{s}</frame>;
