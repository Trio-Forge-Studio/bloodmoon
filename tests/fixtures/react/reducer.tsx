import React, { useCallback, useReducer } from "@rbxts/react";

type Action = { type: "add"; n: number } | { type: "reset" };
function reduce(s: number, a: Action) { switch (a.type) { case "add": return s + a.n; case "reset": return 0; } }
export function R() {
	const [s, dispatch] = useReducer(reduce, 0);
	const add = useCallback((n: number) => dispatch({ type: "add", n }), []);
	return <textbutton Text={`${s}`} Event={{ Activated: () => add(2), MouseButton2Click: () => dispatch({ type: "reset" }) }} />;
}
