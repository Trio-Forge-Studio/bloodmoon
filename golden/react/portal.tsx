import React, { StrictMode } from "@rbxts/react";
import ReactRoblox, { createPortal, createRoot } from "@rbxts/react-roblox";

export function P({ target }: { target: Instance }) { return createPortal(<screengui ResetOnSpawn={false}><frame /></screengui>, target); }
const root = createRoot(new Instance("Folder"));
root.render(<StrictMode><P target={game.GetService("Players").LocalPlayer.WaitForChild("PlayerGui")} /></StrictMode>);
root.unmount();
ReactRoblox.act(() => { root.render(<frame />); });
