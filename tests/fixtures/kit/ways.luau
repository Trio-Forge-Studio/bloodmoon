-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _random = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths", "random")
local random = 1
local list = { _random.stream }
local _self = _random.stream(random)
local _original = random
random += 1
local one = _random.integer(_self, _original, 9)
local function roll(s)
	local _result = s
	if _result ~= nil then
		_result = _random.integer(_result, 1, 6)
	end
	return _result
end
return {
	make = _random.stream,
	list = list,
	one = one,
	roll = roll,
}
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local make = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "a").make
print(make(1))
return nil
