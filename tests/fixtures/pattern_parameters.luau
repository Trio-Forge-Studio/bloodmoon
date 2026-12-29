-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a pattern takes out of a parameter can be assigned to, as the parameter itself can, and so can what `catch` is given.
local function label(_param)
	local x = _param[1]
	local _exp = x
	repeat
		x += 1
		local _caseValue = x
		if _exp == _caseValue then
			return "found"
		end
		if _exp == 1 then
			return "as it was"
		end
	until true
	return "none"
end
local field = function(_param)
	local x = _param.x
	local _exp = x
	repeat
		x += 1
		local _caseValue = x
		if _exp == _caseValue then
			return x
		end
		x -= 1
		local _caseValue_1 = x
		if _exp == _caseValue_1 then
			return 10 * x
		end
	until true
	return 0
end
local function deep(_param)
	local _binding = _param.a
	local x = _binding[1]
	local _binding_1 = _binding[2]
	local y = _binding_1.b
	local change = function()
		y = 9
		return y
	end
	local _exp = y
	repeat
		local _caseValue = change()
		if _exp == _caseValue then
			return "changed"
		end
		if _exp == x then
			return "kept"
		end
	until true
	return "none"
end
local function caught()
	local _exitType, _returns = TS.try(function()
		error(1)
	end, function(e)
		local change = function()
			e = 2
			return 2
		end
		local _exp = e
		repeat
			local _caseValue = change()
			if _exp == _caseValue then
				return TS.TRY_RETURN, table.pack("changed")
			end
			return TS.TRY_RETURN, table.pack("kept")
		until true
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function first(_param)
	local x = _param[1]
	local _exp = x
	repeat
		local _case = 0
		x += 1
		local _caseValue = x
		if _exp == _caseValue then
			_case = 1
		elseif _exp == 1 then
			_case = 2
		end
		if _case == 0 then
			return "none"
		end
		if _case == 1 then
			return "found"
		end
		if _case == 2 then
			return "as it was"
		end
	until true
end
-- Nothing is assigned to this one.
local function still(_param, other)
	local x = _param[1]
	repeat
		local _caseValue = other()
		if x == _caseValue then
			return true
		end
	until true
	return false
end
return {
	label = label,
	deep = deep,
	caught = caught,
	first = first,
	still = still,
	field = field,
}
