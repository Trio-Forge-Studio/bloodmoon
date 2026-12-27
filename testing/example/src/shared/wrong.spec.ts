// @test-environment roblox
import { describe, expect, it } from "@rbxts/jest-globals";

describe("what goes wrong", () => {
	it("is not equal", () => {
		expect({ a: 1 }).toEqual({ a: 2 });
	});
	it("throws in a thread after a wait", () => {
		task.spawn(() => {
			task.wait(0.05);
			error("thrown in a thread");
		});
		task.wait(0.3);
	});
	it("throws in a connection", () => {
		const event = new Instance("BindableEvent");
		event.Event.Connect(() => error("thrown in a connection"));
		event.Fire();
	});
	it("expects in a connection", () => {
		const event = new Instance("BindableEvent");
		event.Event.Connect(value => expect(value).toBe(5));
		event.Fire(4);
	});
	it("is right after all that", () => {
		expect(1).toBe(1);
	});
	it("never ends", () => {
		new Instance("BindableEvent").Event.Wait();
	}, 1000);
	it("is a promise that is rejected", () => Promise.reject("the reason"));
});
