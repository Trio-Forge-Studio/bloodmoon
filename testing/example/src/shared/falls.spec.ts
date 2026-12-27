// @test-environment roblox
import { describe, expect, it, jest } from "@rbxts/jest-globals";

const Workspace = game.GetService("Workspace");

describe("physics", () => {
	it("lets a part fall on the ground", () => {
		const part = new Instance("Part");
		part.Position = new Vector3(0, 10, 0);
		part.Parent = Workspace;
		task.wait(1.5);
		expect(part.Position.Y).toBeCloseTo(part.Size.Y / 2, 1);
		expect(part.AssemblyLinearVelocity.Magnitude).toBeLessThan(0.1);
	});
	it("finds the ground with a ray", () => {
		const hit = Workspace.Raycast(new Vector3(50, 10, 0), new Vector3(0, -20, 0));
		expect(hit?.Position).toEqual(new Vector3(50, 0, 0));
		expect(hit?.Instance.Name).toBe("Ground");
	});
	it("tells when two parts touch", () => {
		const part = new Instance("Part");
		part.Position = new Vector3(20, 5, 0);
		const touched = jest.fn();
		part.Touched.Connect(other => touched(other.Name));
		part.Parent = Workspace;
		task.wait(1.5);
		expect(touched).toHaveBeenCalledWith("Ground");
	});
	it("does not start the scripts of the game", () => {
		expect(Workspace.GetAttribute("GameStarted")).toBeUndefined();
	});
});
