// @test-environment roblox
import { expect, it } from "@rbxts/jest-globals";
import { value } from "./broken";

it("cannot run", () => {
	expect(value).toBeDefined();
});
