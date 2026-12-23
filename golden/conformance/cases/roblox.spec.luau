-- CASE 2
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(game:FindFirstChild("Workspace")).to.equal(game:GetService("Workspace"))
	end
end
return {
	test = test,
}
-- CASE 6
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		expect(game.FindFirstChild(game, "Workspace")).to.equal(game.GetService(game, "Workspace"))
	end
end
return {
	test = test,
}
