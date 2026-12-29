// @test-environment roblox-player
import { expect, it } from "@rbxts/jest-globals";

it("has a new character in each file", () => {
	const character = game.GetService("Players").GetPlayers()[0].Character;
	expect(character?.FindFirstChildOfClass("Humanoid")?.Health).toBe(100);
});
