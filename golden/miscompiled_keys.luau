-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts gets wrong: keys that are numbers. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_keys.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
local quoted = {
	["16"] = "a",
	["1.5"] = "b",
	["18"] = "c",
	[17] = "d",
	["01"] = "e",
}
show("quoted, read by number", function()
	return quoted[16]
end)
show("quoted fraction, read by number", function()
	return quoted[1.5]
end)
show("quoted in brackets, read by number", function()
	return quoted[18]
end)
show("quoted, read by string", function()
	return quoted["16"]
end)
show("number, read by number", function()
	return quoted[17]
end)
show("number, read by string", function()
	return quoted["17"]
end)
show("no number, read by string", function()
	return quoted["01"]
end)
show("quoted, taken out by number", function()
	local found = quoted[16]
	return found
end)
local byNumber = {
	["1"] = "a",
	[2] = "b",
}
show("quoted in a list of numbers", function()
	local _exp = { 1 }
	local _arg0 = function(i)
		return byNumber[i]
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue[1]
end)
show("number in a list of numbers", function()
	local _exp = { 2 }
	local _arg0 = function(i)
		return byNumber[i]
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue[1]
end)
local byName = {
	["1"] = "a",
	[2] = "b",
}
show("quoted in a list of names", function()
	local _exp = { "1" }
	local _arg0 = function(i)
		return byName[i]
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue[1]
end)
show("number in a list of names", function()
	local _exp = { "2" }
	local _arg0 = function(i)
		return byName[i]
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue[1]
end)
local Slots
do
	Slots = setmetatable({}, {
		__tostring = function()
			return "Slots"
		end,
	})
	Slots.__index = Slots
	function Slots.new(...)
		local self = setmetatable({}, Slots)
		return self:constructor(...) or self
	end
	function Slots:constructor()
		self["3"] = "a"
		self[4] = "b"
	end
end
show("quoted field", function()
	return Slots.new()[3]
end)
show("number field", function()
	return Slots.new()[4]
end)
return nil
