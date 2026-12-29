-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function plain()
	local _success, _left = pcall(function()
		return true
	end)
	if not _success then
		return nil
	elseif _left then
		return nil
	end
end
local function value(n)
	local _success, _left, _value = pcall(function()
		if n > 1 then
			return true, n
		end
		return true, num()
	end)
	local _thrown
	if not _success then
		_success, _left, _value = xpcall(function(e)
			return true, `{e}`
		end, TS.keep, _left)
		_thrown = not _success and TS.kept(_left)
	end
	print(n)
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
end
local function both(xs)
	for _, x in xs do
		local _success, _left, _value = xpcall(function()
			if x > 2 then
				return "break"
			end
			if x > 1 then
				return "return", x
			end
			return "continue"
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		print(x)
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left == "return" then
			return _value
		elseif _left == "break" then
			break
		elseif _left then
			continue
		end
	end
	return 0
end
local function deep()
	while true do
		local _success, _left, _value = xpcall(function()
			local _success_1, _left_1, _value_1 = pcall(function()
				if num() > 1 then
					return "return", 1
				end
				if num() > 2 then
					return "break"
				end
				return "continue"
			end)
			if not _success_1 then
				return "return", 2
			elseif _left_1 == "return" then
				return "return", _value_1
			elseif _left_1 == "break" then
				return "break"
			elseif _left_1 then
				return "continue"
			end
		end, TS.keep)
		local _thrown = not _success and TS.kept(_left)
		do
			local _exp = num()
			repeat
				if _exp == 1 then
					break
				end
			until true
		end
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left == "return" then
			return _value
		elseif _left == "break" then
			break
		elseif _left then
			continue
		end
	end
	return 3
end
local function only(xs)
	for _, x in xs do
		local _success, _left = pcall(function()
			local _success_1, _left_1 = xpcall(function()
				if x > 1 then
					return true
				end
			end, TS.keep)
			local _thrown = not _success_1 and TS.kept(_left_1)
			print(1)
			if not _success_1 then
				error(TS.rethrown(_left_1, _thrown), 0)
			elseif _left_1 then
				return true
			end
		end)
		if not _success then
			print(2)
		elseif _left then
			break
		end
	end
	repeat
		do
			local _success, _left = pcall(function()
				return true
			end)
			if _success and _left then
				continue
			end
		end
	until not (num() > 1)
end
return {
	plain = plain,
	value = value,
	both = both,
	deep = deep,
	only = only,
}
