-- Compiled with roblox-ts v3.0.0-dev-d850993
local a1 = function(t)
	return t(may())
end
local a2 = function(t)
	return t((may()))
end
local a3 = function(t)
	return t(may())
end
local a4 = function(t)
	return t((may()))
end
local a5 = function(t)
	return t(may())
end
local a6 = function(t)
	return t((may()))
end
local a7 = function(t)
	return t((may()))
end
local a8 = function(t)
	return t((may()))
end
local a9 = function(t)
	local _result = t
	if _result ~= nil then
		_result = _result((may()))
	end
	return _result
end
local b1 = function(t)
	return t(may())
end
local b2 = function(t)
	return t(may())
end
local b3 = function(t)
	return { t.of((may())), t.own(may()), t.on(may()) }
end
local b4 = function(part)
	return print((part:FindFirstChild("a")), math.abs(may()), tostring((may())))
end
local b5 = function(t, u, v)
	local _exp = t((may()))
	local _exp_1 = u((may()))
	local _result = v
	if _result ~= nil then
		_result = _result((may()))
	end
	return { _exp, _exp_1, _result }
end
return {
	a1 = a1,
	a2 = a2,
	a3 = a3,
	a4 = a4,
	a5 = a5,
	a6 = a6,
	a7 = a7,
	a8 = a8,
	a9 = a9,
	b1 = b1,
	b2 = b2,
	b3 = b3,
	b4 = b4,
	b5 = b5,
}
