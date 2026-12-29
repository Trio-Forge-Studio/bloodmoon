import React, { createRef } from "@rbxts/react";

export const r = createRef<Frame>();
export const a = <frame ref={r} Tag="x" />;
export const b = <frame ref={f => f?.Destroy()} />;
export const c = React.createElement("frame", { Size: new UDim2() }, <frame />, <frame />);
export const e: React.ComponentProps<typeof T> = { q: 1 };
function T(p: { q: number }) { return undefined; }
export type E = React.ElementRef<"frame">;
