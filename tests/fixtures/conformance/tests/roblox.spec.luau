-- Compiled with roblox-ts v3.0.0-dev-d850993
return function()
	it("should support using the Roblox API", function()
		expect(game:FindFirstChild("Workspace")).to.equal(game:GetService("Workspace"))
		expect(game:GetService("Workspace").ClassName == "Workspace").to.equal(true)
		expect(Instance.new("Part").ClassName == "Folder").to.equal(false)
	end)
	it("should support calling Roblox API methods with element expressions", function()
		expect(game:FindFirstChild("Workspace")).to.equal(game:GetService("Workspace"))
	end)
end
