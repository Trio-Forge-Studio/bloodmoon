-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local planet = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "planet").planet
for id, name in planet do
	print(id, name)
end
local _array = {}
local _length = #_array
local _iterFunc = planet
while true do
	local _results = { _iterFunc() }
	if _results[1] == nil then
		break
	end
	_length += 1
	_array[_length] = _results
end
local all = _array
return {
	all = all,
}
