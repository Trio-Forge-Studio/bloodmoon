-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- 3010, 3015: `yield*` hands on what is sent, and variables that need no copy.
local function inner()
	return TS.generator(function()
		return (coroutine.yield(1)) + 1
	end)
end
local function outer()
	return TS.generator(function()
		local _next = inner().next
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
print(outer().next())
local set = {}
set[coroutine.running()] = true
local map = {}
local world = game:GetService("Workspace")
map[`Name: {world.Name}`] = world:FindFirstChild("M")
local list = { `T` }
table.insert(list, `U`)
local function push(to, s)
	table.insert(to, s)
	local t = s
	table.insert(to, t)
end
local function health(char)
	local _h = char
	if _h ~= nil then
		_h = _h:FindFirstChildOfClass("Humanoid")
		if _h ~= nil then
			_h = _h.Health
		end
	end
	local h = _h
	print(h)
	return h
end
local a = ({
	a = 3,
}).a
local function check(arg)
	if not (type(arg) == "string") then
		error("no")
	end
	return arg .. tostring(a)
end
return {
	push = push,
	health = health,
	check = check,
}
