-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- A caught variable counts as constant unless a `let` holds the whole `try`.
local i = 0
TS.try(function()
	print("a")
end, function(e)
	local _exp = i
	local _original = i
	i += 1
	use(e, _exp, _original)
end)
local inConst = function()
	TS.try(function()
		print("b")
	end, function(e)
		local _original = i
		i += 1
		use(e, _original)
	end)
end
exports.inLet = function()
	TS.try(function()
		print("c")
	end, function(e)
		local _original = i
		i += 1
		use(e, _original)
	end)
end
local function shadow(e)
	TS.try(function()
		print(e)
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
		print(1)
	end, function(_e)
		print(_e)
		TS.try(function()
			print(2)
		end, function(e)
			print(e, _e)
			error(_e)
		end)
	end)
end
local function names(_exitType, _returns)
	local _exitType_1, _returns_1 = TS.try(function()
		return TS.TRY_RETURN, table.pack(_exitType)
	end, function() end)
	if _exitType_1 then
		return unpack(_returns_1, 1, _returns_1.n)
	end
	return _returns
end
exports.shadow = shadow
exports.twice = twice
exports.names = names
exports.inConst = inConst
return exports
