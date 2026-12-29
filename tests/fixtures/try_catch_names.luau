-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- A caught variable counts as constant unless a `let` holds the whole `try`.
local i = 0
local _success, _error = pcall(function()
	may("a")
end)
if not _success then
	local e = _error
	local _exp = i
	local _original = i
	i += 1
	use(e, _exp, _original)
end
local inConst = function()
	local _success_1, _error_1 = pcall(function()
		may("b")
	end)
	if not _success_1 then
		local e = _error_1
		local _original = i
		i += 1
		use(e, _original)
	end
end
exports.inLet = function()
	local _success_1, _error_1 = pcall(function()
		may("c")
	end)
	if not _success_1 then
		local e = _error_1
		local _original = i
		i += 1
		use(e, _original)
	end
end
local function shadow(e)
	local _success_1, _error_1 = pcall(function()
		may(e)
	end)
	if not _success_1 then
		local e = _error_1
		local f = function(e)
			return e
		end
		use(e, f("x"))
	end
	return e
end
local function twice()
	local _success_1, _error_1 = pcall(function()
		may(1)
	end)
	if not _success_1 then
		local _e = _error_1
		print(_e)
		local _success_2, _error_2 = pcall(function()
			may(2)
		end)
		if not _success_2 then
			local e = _error_2
			print(e, _e)
			error(_e, 0)
		end
	end
end
local function names(_left, _value)
	local _success_1, _left_1, _value_1 = pcall(function()
		return true, _left
	end)
	if _success_1 and _left_1 then
		return _value_1
	end
	return _value
end
exports.shadow = shadow
exports.twice = twice
exports.names = names
exports.inConst = inConst
return exports
