-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The field of a class keeps the variable of the turn in which the class is made.
local function kept()
	local made = {}
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i ~= 3) then
				break
			end
			local Box
			do
				Box = setmetatable({}, {
					__tostring = function()
						return "Box"
					end,
				})
				Box.__index = Box
				function Box.new(...)
					local self = setmetatable({}, Box)
					return self:constructor(...) or self
				end
				function Box:constructor()
					self.n = i
					self.later = function()
						return i
					end
				end
			end
			local _class
			do
				_class = setmetatable({}, {
					__tostring = function()
						return "Anonymous"
					end,
				})
				_class.__index = _class
				function _class.new(...)
					local self = setmetatable({}, _class)
					return self:constructor(...) or self
				end
				function _class:constructor()
					self.n = i * 10
				end
			end
			local later = _class
			local _arg0 = Box.new()
			local _arg1 = later.new()
			-- ▼ Array.push ▼
			table.insert(made, _arg0)
			table.insert(made, _arg1)
			-- ▲ Array.push ▲
			after(function()
				return print(Box.new().n, later.new().n)
			end)
			_i = i
		end
	end
	local _arg0 = function(m)
		return m.n
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#made)
	for _k, _v in made do
		_newValue[_k] = _arg0(_v, _k - 1, made)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function outlives()
	local _class
	do
		_class = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
		})
		_class.__index = _class
		function _class.new(...)
			local self = setmetatable({}, _class)
			return self:constructor(...) or self
		end
		function _class:constructor()
			self.n = -1
		end
	end
	local Last = _class
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i ~= 2) then
				break
			end
			local _class_1
			do
				_class_1 = setmetatable({}, {
					__tostring = function()
						return "Anonymous"
					end,
				})
				_class_1.__index = _class_1
				function _class_1.new(...)
					local self = setmetatable({}, _class_1)
					return self:constructor(...) or self
				end
				function _class_1:constructor()
					self.n = i
				end
			end
			Last = _class_1
			_i = i
		end
	end
	return Last.new().n
end
-- These are read at once.
local function at_once()
	local sum = 0
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i ~= 3) then
				break
			end
			local Box
			do
				Box = setmetatable({}, {
					__tostring = function()
						return "Box"
					end,
				})
				Box.__index = Box
				function Box.new(...)
					local self = setmetatable({}, Box)
					return self:constructor(...) or self
				end
				function Box:constructor()
				end
				Box.n = i
				do
					sum += i
				end
			end
			sum += Box.n
		end
	end
	return sum
end
return {
	kept = kept,
	outlives = outlives,
	at_once = at_once,
}
