import React, { useEffect, useState } from "@rbxts/react";

function useThing<T extends defined>(make: () => T, deps: unknown[]): T | undefined {
	const [v, set] = useState<T>();
	useEffect(() => { set(make()); return () => set(undefined); }, deps);
	return v;
}
export function X() { const t = useThing(() => ({ a: 1 }), []); return t && <textlabel Text={`${t.a}`} />; }
