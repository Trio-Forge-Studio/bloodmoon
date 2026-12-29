-- Compiled with roblox-ts v3.0.0-dev-d850993
-- JavaScript asks whether what `return` gives is an object. Behind `Iterator<number>` nothing says that this one gives nothing.
local closed = 0
local bag = {
	["@@iterator"] = function(self)
		local steps = {
			next = function()
				return {
					done = false,
					value = 1,
				}
			end,
			["return"] = function(self)
				closed += 1
			end,
		}
		return steps
	end,
}
local function first()
	local _success, _left, _value = pcall(function()
		do
			local _own = bag["@@iterator"]
			local _iterator = bag
			if _own then
				_iterator = _own(bag)
			end
			local _next = _iterator.next
			local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
			local _inside = false
			local _loop = function()
				while true do
					_inside = false
					local _result = if _isMethod then _next(_iterator) else _next()
					if _result.done then
						return nil
					end
					_inside = true
					local n = _result.value
					return true, n
				end
			end
			local _success_1, _exit, _value_1
			if _iterator["return"] == nil then
				_success_1 = true
				_exit, _value_1 = _loop()
			else
				_success_1, _exit, _value_1 = pcall(_loop)
			end
			if not _success_1 then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				local _close = _iterator["return"]
				if _close ~= nil then
					_close(_iterator)
				end
				return true, _value_1
			end
		end
	end)
	if not _success then
		return "error"
	elseif _left then
		return _value
	end
end
print((first()))
print(closed)
return nil
