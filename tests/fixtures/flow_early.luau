-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function steps(start)
	local matrix = start
	if matrix == nil then
		return nil
	end
	for axis = 0, 2 do
		local rotated = rotate(matrix, axis)
		if rotated == nil then
			return nil
		end
		matrix = rotated
	end
	return #matrix
end
local awaited = TS.async(function(start)
	local matrix = start
	if not matrix then
		return 0
	end
	while #matrix < 10 do
		local later = TS.await(rotateLater(matrix, 1))
		matrix = later
	end
	return #matrix
end)
local function patterns(start)
	local matrix = start
	if not matrix then
		return 0
	end
	while #matrix > 1 do
		local _binding = split(matrix)
		local left = _binding.left
		local right = _binding.right
		if right == nil then
			right = left
		end
		matrix = right
	end
	return #matrix
end
local function casts(start)
	local value = start
	while type(value) == "string" do
		local later = (value .. "a")
		value = later
	end
	return value
end
local Fields
do
	Fields = setmetatable({}, {
		__tostring = function()
			return "Fields"
		end,
	})
	Fields.__index = Fields
	function Fields.new(...)
		local self = setmetatable({}, Fields)
		return self:constructor(...) or self
	end
	function Fields:constructor()
		self.second = 1
		self.first = make(self.second)
		self.third = make(self:fourth())
	end
	function Fields:fourth()
		return self.third
	end
end
return {
	steps = steps,
	awaited = awaited,
	patterns = patterns,
	casts = casts,
	Fields = Fields,
}
