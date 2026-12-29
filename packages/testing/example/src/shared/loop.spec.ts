// @test-environment roblox
import { it } from "@rbxts/jest-globals";

it("is right before the loop", () => {});
it("never waits and never ends", () => {
	while (true) {}
});
it("is still run", () => {});
it("catches what ends it", () => {
	while (true) {
		pcall(() => {
			while (true) {}
		});
	}
});
it("is run too, when Roblox ends that one", () => {});
