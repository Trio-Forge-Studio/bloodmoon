// @test-environment roblox
import { expect, it } from "@rbxts/jest-globals";
import { ask, loaded } from "./counter";

const ReplicatedStorage = game.GetService("ReplicatedStorage");
const Workspace = game.GetService("Workspace");

// The other file named `fresh` is the same, and one of the two runs after the other.
it("is as if no other file had run", () => {
	expect(ask()).toBe(1);
	expect(loaded).toBe(1);
	expect(ReplicatedStorage.FindFirstChild("Left")).toBeUndefined();
	expect(Workspace.FindFirstChild("Ground")).toBeDefined();
});
it("is not reached by what another file has left", () => {
	const ticks = Workspace.GetAttribute("Ticks");
	task.wait(0.3);
	expect(Workspace.GetAttribute("Ticks")).toBe(ticks);
});
it("leaves things behind", () => {
	const left = new Instance("Folder");
	left.Name = "Left";
	left.Parent = ReplicatedStorage;
	Workspace.FindFirstChild("Ground")!.Destroy();
	let count = 0;
	const tick = () => Workspace.SetAttribute("Ticks", ++count);
	game.GetService("RunService").Heartbeat.Connect(tick);
	task.spawn(() => {
		while (true) {
			task.wait();
			tick();
		}
	});
	task.wait(0.1);
	expect(count).toBeGreaterThan(1);
});
