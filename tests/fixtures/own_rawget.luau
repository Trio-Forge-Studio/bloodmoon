-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The Luau asks `rawget` whether the `next` of an iterator is a method, so a variable of that name goes by another one.
local rawget_1 = "mine"
local bag = {
	["@@iterator"] = function(self)
		local at = 0
		local steps = {
			next = function()
				at += 1
				return if at > 2 then {
					done = true,
					value = nil,
				} else {
					done = false,
					value = at,
				}
			end,
		}
		return steps
	end,
}
local function each(from)
	return TS.generator(function()
		local _own = from["@@iterator"]
		local _iterator = from
		if _own then
			_iterator = _own(from)
		end
		local _next = _iterator.next
		local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
		local _currentInput
		while true do
			local _result = if _isMethod then _next(_iterator, _currentInput) else _next(_currentInput)
			if _result.done then
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
	end)
end
local given = each(bag)
print(rawget_1, given.next().value, given.next().value, given.next().done)
return nil
