-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What decorators are told of members with computed names, and classes that extend what they are given.
local word = "worded"
local loose = "loose"
local told = {}
local function byText(_target, key)
	table.insert(told, key)
end
local function byMark(_target, key)
	table.insert(told, if key == mark then "mark" else "other")
end
local function either(_target, key)
	table.insert(told, if key == mark then "mark" else key)
end
local Marked
do
	Marked = setmetatable({}, {
		__tostring = function()
			return "Marked"
		end,
	})
	Marked.__index = Marked
	function Marked.new(...)
		local self = setmetatable({}, Marked)
		return self:constructor(...) or self
	end
	function Marked:constructor()
		self["in quotes"] = 3
	end
	local _key = mark
	Marked[_key] = function(self)
		return 1
	end
	local _key_1 = word
	Marked[_key_1] = function(self)
		return 2
	end
	function Marked:plain()
		return 4
	end
	local _key_2 = loose
	Marked[_key_2] = function(self)
		return 5
	end
	local _descriptor = byMark(Marked, _key, {
		value = Marked[_key],
	})
	if _descriptor then
		Marked[_key] = _descriptor.value
	end
	local _descriptor_1 = byText(Marked, _key_1, {
		value = Marked[_key_1],
	})
	if _descriptor_1 then
		Marked[_key_1] = _descriptor_1.value
	end
	byText(Marked, "in quotes")
	local _descriptor_2 = either(Marked, "plain", {
		value = Marked.plain,
	})
	if _descriptor_2 then
		Marked.plain = _descriptor_2.value
	end
	local _descriptor_3 = byMark(Marked, _key_2, {
		value = Marked[_key_2],
	})
	if _descriptor_3 then
		Marked[_key_2] = _descriptor_3.value
	end
end
local Both
do
	Both = setmetatable({}, {
		__tostring = function()
			return "Both"
		end,
	})
	Both.__index = Both
	function Both.new(...)
		local self = setmetatable({}, Both)
		return self:constructor(...) or self
	end
	function Both:constructor()
	end
	local _key = word
	Both[_key] = function(self)
		return 2
	end
	Both[mark] = 1
	either(Both, mark)
	local _descriptor = either(Both, _key, {
		value = Both[_key],
	})
	if _descriptor then
		Both[_key] = _descriptor.value
	end
end
local function doubled(base)
	local _class
	do
		local super = base
		local Doubled = setmetatable({}, {
			__tostring = function()
				return "Doubled"
			end,
			__index = super,
		})
		Doubled.__index = Doubled
		function Doubled.new(...)
			local self = setmetatable({}, Doubled)
			return self:constructor(...) or self
		end
		function Doubled:constructor(...)
			super.constructor(self, ...)
		end
		function Doubled:size(by)
			return super.size(self, if type(by) == "number" then by else #by) * 2
		end
		_class = Doubled
	end
	return _class
end
local Plate
do
	Plate = setmetatable({}, {
		__tostring = function()
			return "Plate"
		end,
	})
	Plate.__index = Plate
	function Plate.new(...)
		local self = setmetatable({}, Plate)
		return self:constructor(...) or self
	end
	function Plate:constructor()
	end
	function Plate:size(by)
		return by + 1
	end
	Plate = doubled(Plate) or Plate
end
local Wide = doubled(Plate)
local wide = Wide.new()
print(table.concat(told, " "))
local _self = Marked.new()
local _exp = _self[mark](_self)
local _self_1 = Marked.new()
print(_exp, _self_1[word](_self_1), Marked.new()["in quotes"], Marked.new():plain())
print(Both[mark], Both[word](Both))
print(Plate.new():size(2), wide:size(2))
return nil
