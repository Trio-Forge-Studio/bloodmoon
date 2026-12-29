-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- A caught variable counts as constant unless a `let` holds the whole `try`.
local i = 0
TS.try(function()
	may("a")
end, function(e)
	local _exp = i
	local _original = i
	i += 1
	use(e, _exp, _original)
end)
local inConst = function()
	TS.try(function()
		may("b")
	end, function(e)
		local _original = i
		i += 1
		use(e, _original)
	end)
end
exports.inLet = function()
	TS.try(function()
		may("c")
	end, function(e)
		local _original = i
		i += 1
		use(e, _original)
	end)
end
local function shadow(e)
	TS.try(function()
		may(e)
	end, function(e)
		local f = function(e)
			return e
		end
		use(e, f("x"))
	end)
	return e
end
local function twice()
	TS.try(function()
		may(1)
	end, function(_e)
		print(_e)
		TS.try(function()
			may(2)
		end, function(e)
			print(e, _e)
			error(_e)
		end)
	end)
end
local function names(_left, _value)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(_left)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return _value
end
exports.shadow = shadow
exports.twice = twice
exports.names = names
exports.inConst = inConst
return exports
