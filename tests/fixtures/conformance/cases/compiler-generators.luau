-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function delegate()
	return TS.generator(function()
		local _next = getIterator().next
		local _currentInput
		local _returnValue
		while true do
			local _result = _next(_currentInput)
			if _result.done then
				_returnValue = _result.value
				break
			end
			_currentInput = coroutine.yield(_result.value)
		end
		return _returnValue
	end)
end
return nil
