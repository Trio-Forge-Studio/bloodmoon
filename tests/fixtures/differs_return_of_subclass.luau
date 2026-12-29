-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A loop goes by the type: `Count` has no `return`, so none is looked for, also where a subclass has one.
local Count
do
	Count = setmetatable({}, {
		__tostring = function()
			return "Count"
		end,
	})
	Count.__index = Count
	function Count.new(...)
		local self = setmetatable({}, Count)
		return self:constructor(...) or self
	end
	function Count:constructor()
		self.at = 0
	end
	function Count:next()
		self.at += 1
		return if self.at > 3 then {
			done = true,
			value = nil,
		} else {
			done = false,
			value = self.at,
		}
	end
	Count["@@iterator"] = function(self)
		return self
	end
end
local Closes
do
	local super = Count
	Closes = setmetatable({}, {
		__tostring = function()
			return "Closes"
		end,
		__index = super,
	})
	Closes.__index = Closes
	function Closes.new(...)
		local self = setmetatable({}, Closes)
		return self:constructor(...) or self
	end
	function Closes:constructor(...)
		super.constructor(self, ...)
		self.closed = false
	end
	Closes["return"] = function(self)
		self.closed = true
		return {
			done = true,
			value = nil,
		}
	end
end
local function first(from)
	local _iterator = from["@@iterator"](from)
	local _next = _iterator.next
	while true do
		local _result = _next(_iterator)
		if _result.done then
			break
		end
		local n = _result.value
		return n
	end
	return 0
end
local hidden = Closes.new()
print(first(hidden))
print(hidden.closed)
local seen = Closes.new()
do
	local _iterator = seen["@@iterator"](seen)
	local _next = _iterator.next
	local _inside = false
	local _success, _exit = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 2 then
				break
			end
		end
		return true
	end)
	if not _success then
		if _inside then
			pcall(_iterator["return"], _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_iterator["return"](_iterator)
	end
end
print(seen.closed)
return nil
