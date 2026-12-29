// @test-environment roblox-player
import { describe, expect, it, jest } from "@rbxts/jest-globals";

const player = () => game.GetService("Players").GetPlayers()[0];
const humanoid = () => player().Character!.FindFirstChildOfClass("Humanoid")!;

describe("a player", () => {
	it("is there with a character", () => {
		expect(player().Character).toBeDefined();
		expect(humanoid().Health).toBe(100);
	});
	it("stands on the ground, and walks", () => {
		const character = player().Character!;
		const from = character.GetPivot().Position;
		humanoid().MoveTo(from.add(new Vector3(10, 0, 0)));
		expect(humanoid().MoveToFinished.Wait()[0]).toBe(true);
		expect(character.GetPivot().Position.sub(from).Magnitude).toBeGreaterThan(8);
	}, 10000);
	it("dies", () => {
		const died = jest.fn();
		humanoid().Died.Connect(() => died());
		humanoid().Health = 0;
		task.wait(0.5);
		expect(died).toHaveBeenCalledTimes(1);
	});
	it("runs no script of the game", () => {
		expect(game.GetService("Workspace").GetAttribute("GameStarted")).toBeUndefined();
	});
});
