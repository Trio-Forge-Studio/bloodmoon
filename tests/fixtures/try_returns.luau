-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function plain()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(nil)
	end, function()
		return TS.TRY_RETURN, table.pack(nil)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function value(n)
	local _exitType, _returns = TS.try(function()
		if n > 1 then
			return TS.TRY_RETURN, table.pack(n)
		end
		return TS.TRY_RETURN, table.pack(num())
	end, function(e)
		return TS.TRY_RETURN, table.pack(`{e}`)
	end, function()
		print(n)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function both(xs)
	for _, x in xs do
		local _exitType, _returns = TS.try(function()
			if x > 1 then
				return TS.TRY_RETURN, table.pack(x)
			end
			if x > 2 then
				return TS.TRY_BREAK
			end
			return TS.TRY_CONTINUE
		end, nil, function()
			print(x)
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
	end
	return 0
end
local function deep()
	while true do
		local _exitType, _returns = TS.try(function()
			local _exitType_1, _returns_1 = TS.try(function()
				if num() > 1 then
					return TS.TRY_RETURN, table.pack(1)
				end
				if num() > 2 then
					return TS.TRY_BREAK
				end
				return TS.TRY_CONTINUE
			end, function()
				return TS.TRY_RETURN, table.pack(2)
			end)
			if _exitType_1 then
				return _exitType_1, _returns_1
			end
		end, nil, function()
			local _exp = num()
			repeat
				if _exp == 1 then
					break
				end
			until true
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
	end
	return 3
end
local function only(xs)
	for _, x in xs do
		local _exitType, _returns = TS.try(function()
			local _exitType_1, _returns_1 = TS.try(function()
				if x > 1 then
					return TS.TRY_BREAK
				end
			end, nil, function()
				print(1)
			end)
			if _exitType_1 then
				return _exitType_1
			end
		end, function()
			print(2)
		end)
		if _exitType then
			break
		end
	end
	repeat
		do
			local _exitType, _returns = TS.try(function()
				return TS.TRY_CONTINUE
			end, function() end)
			if _exitType then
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
