import React, { createContext, useContext, useMemo, useState, ReactNode } from "@rbxts/react";

const Theme = createContext<{ color: Color3; set?: (c: Color3) => void }>({ color: new Color3() });
export function useTheme() { return useContext(Theme); }
export function Provider({ children }: { children?: ReactNode }) {
	const [color, set] = useState(() => Color3.fromRGB(1, 2, 3));
	const value = useMemo(() => ({ color, set }), [color]);
	return <Theme.Provider value={value}>{children}</Theme.Provider>;
}
export function Shown() { return <Provider><frame BackgroundColor3={useTheme().color} /></Provider>; }
