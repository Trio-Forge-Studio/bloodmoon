// @test-environment roblox
/// <reference types="@rbxts/testez/globals" />

export = () => {
	describe("TestEZ", () => {
		it("has its globals", () => {
			expect(1 + 1).to.equal(2);
			expect(() => error("no")).to.throw();
		});
		it("fails", () => {
			expect(new Vector3(1, 2, 3)).to.equal(new Vector3(1, 2, 4));
		});
		itSKIP("is skipped", () => {});
	});
};
