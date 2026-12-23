-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(game:FindFirstChild("Workspace")).to.equal(game:GetService("Workspace"))
		expect(game:GetService("Workspace").ClassName == "Workspace").to.equal(true)
		expect(Instance.new("Part").ClassName == "Folder").to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(game:FindFirstChild("Workspace")).to.equal(game:GetService("Workspace"))
	end
end
return {
	test = test,
}
