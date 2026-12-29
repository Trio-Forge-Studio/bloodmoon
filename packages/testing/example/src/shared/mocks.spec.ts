// @test-environment roblox
import { describe, expect, it, jest } from "@rbxts/jest-globals";

const Counter = script.Parent!.FindFirstChild("counter") as ModuleScript;

describe("mocks", () => {
	it("replaces a module", () => {
		jest.resetModules();
		jest.mock(Counter, () => ({ ask: () => 42 }));
		expect((require(Counter) as { ask: () => number }).ask()).toBe(42);
	});
	it("moves the time", () => {
		jest.useFakeTimers();
		const done = jest.fn();
		task.delay(60, () => done());
		jest.advanceTimersByTime(60000);
		expect(done).toHaveBeenCalledTimes(1);
		jest.useRealTimers();
	});
	it("shows what is printed", () => {
		print("printed by a test", 1, true, "é");
	});
});
