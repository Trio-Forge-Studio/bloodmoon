-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `return` of a function straight out of a `try`, for which roblox-ts has the function around it answer nothing.
local function arrow(n)
	local _success, _left, _value = pcall(function()
		if n < 0 then
			error("thrown", 0)
		end
		return true, function()
			return n
		end
	end)
	if not _success then
		return function()
			return -1
		end
	elseif _left then
		return _value
	end
end
print(arrow(1)(), arrow(-2)())
local function written(n)
	local _success, _left, _value = xpcall(function()
		return true, function()
			return n
		end
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	print("finally")
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
end
print(written(2)())
local function caught(n)
	local _success = pcall(function()
		error("thrown", 0)
	end)
	if not _success then
		return function()
			return n
		end
	end
end
print(caught(3)())
-- The same with something around the function, which roblox-ts has right.
local use = function(f)
	return f()
end
local function called(n)
	local _success, _left, _value = pcall(function()
		return true, use(function()
			return n
		end)
	end)
	if not _success then
		return -1
	elseif _left then
		return _value
	end
end
local function held(n)
	local _success, _left, _value = pcall(function()
		if n < 0 then
			error("thrown", 0)
		end
		return true, {
			f = function()
				return n
			end,
		}
	end)
	if not _success then
		return {
			f = function()
				return -1
			end,
		}
	elseif _left then
		return _value
	end
end
local function named(n)
	local _success, _left, _value = pcall(function()
		if n < 0 then
			error("thrown", 0)
		end
		local f = function()
			return n
		end
		return true, f
	end)
	if not _success then
		return function()
			return -1
		end
	elseif _left then
		return _value
	end
end
print(called(1), held(2).f(), held(-2).f(), named(3)(), named(-2)())
return nil
